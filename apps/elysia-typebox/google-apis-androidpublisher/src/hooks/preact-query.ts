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

export function getAndroidpublisherKey() {
  return ['androidpublisher'] as const
}

export function getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/internalappsharing/{packageName}/artifacts/apk',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['apk']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3.applications.internalappsharing>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications.internalappsharing
          >['artifacts']['apk']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['apk']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['apk']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3.applications
        .internalappsharing(params)
        .artifacts.apk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApk<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['apk']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications.internalappsharing>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidpublisher.v3.applications.internalappsharing
              >['artifacts']['apk']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.androidpublisher.v3.applications.internalappsharing
            >['artifacts']['apk']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.androidpublisher.v3.applications.internalappsharing
            >['artifacts']['apk']['post']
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
    getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkMutationOptions<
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

export function getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/internalappsharing/{packageName}/artifacts/bundle',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['bundle']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3.applications.internalappsharing>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications.internalappsharing
          >['artifacts']['bundle']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['bundle']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['bundle']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3.applications
        .internalappsharing(params)
        .artifacts.bundle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundle<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications.internalappsharing
        >['artifacts']['bundle']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications.internalappsharing>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidpublisher.v3.applications.internalappsharing
              >['artifacts']['bundle']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.androidpublisher.v3.applications.internalappsharing
            >['artifacts']['bundle']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.androidpublisher.v3.applications.internalappsharing
            >['artifacts']['bundle']['post']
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
    getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/deviceTierConfigs',
    params,
    keyArgs,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .deviceTierConfigs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/deviceTierConfigs',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .deviceTierConfigs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidpublisher.v3.applications
              >['deviceTierConfigs']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/deviceTierConfigs/{deviceTierConfigId}',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .deviceTierConfigs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ApplicationsPackageNameEditsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEdits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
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
  const mutationDefaults = getPostAndroidpublisherV3ApplicationsPackageNameEditsMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['apks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['apks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['apks']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['apks']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksMutationOptions<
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

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/externallyHosted',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['externallyHosted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['apks']['externallyHosted']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['externallyHosted']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['externallyHosted']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks.externallyHosted.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHosted<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['apks']['externallyHosted']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']['externallyHosted']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['apks']['externallyHosted']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['apks']['externallyHosted']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedMutationOptions<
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

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/deobfuscationFiles/{deobfuscationFileType}',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['deobfuscationFiles']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['deobfuscationFiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']
            >['deobfuscationFiles']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['deobfuscationFiles']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['deobfuscationFiles']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks(params3)
        .deobfuscationFiles(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['deobfuscationFiles']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['deobfuscationFiles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['apks']
                >['deobfuscationFiles']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['deobfuscationFiles']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['deobfuscationFiles']
            >['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
      >['expansionFiles']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']
            >['expansionFiles']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks(params3)
        .expansionFiles(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['apks']
                >['expansionFiles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
        >['expansionFiles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['apks']
                >['expansionFiles']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
        >['expansionFiles']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
    'PUT',
  ] as const
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']
            >['expansionFiles']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks(params3)
        .expansionFiles(params4)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['apks']
                >['expansionFiles']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['expansionFiles']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['expansionFiles']
            >['put']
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
    getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']
            >['expansionFiles']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks(params3)
        .expansionFiles(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['apks']
                >['expansionFiles']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['expansionFiles']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['expansionFiles']
            >['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['apks']
            >['expansionFiles']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .apks(params3)
        .expansionFiles(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
          >['expansionFiles']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
    >['expansionFiles']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['apks']
                >['expansionFiles']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['expansionFiles']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['apks']
              >['expansionFiles']
            >['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/bundles',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
    >['bundles']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['bundles']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .bundles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['bundles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['bundles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['bundles']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['bundles']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/bundles',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['bundles']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .bundles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['bundles']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['bundles']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['bundles']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['bundles']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
    >['countryAvailability']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/countryAvailability/{track}',
    params,
    params2,
    params3,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['countryAvailability']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['countryAvailability']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
    >['countryAvailability']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['countryAvailability']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['countryAvailability']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .countryAvailability(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['countryAvailability']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['countryAvailability']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
    >['countryAvailability']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['countryAvailability']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['countryAvailability']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['countryAvailability']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['countryAvailability']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
    >['countryAvailability']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['countryAvailability']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['countryAvailability']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
    >['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    'PUT',
  ] as const
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['details']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .details.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['details']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['details']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['details']['put']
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
    getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationOptions<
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

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['details']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .details.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['details']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['details']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['details']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['details']['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
    >['listings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['listings']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['listings']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']['delete']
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    params,
    params2,
    params3,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryKey
    >
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    'PUT',
  ] as const
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >['put']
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
    getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationOptions<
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

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationOptions<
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

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
      >
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['listings']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['listings']
                >
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['listings']
        >
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)(params4)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['listings']
                >
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >
            >['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['listings']
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['listings']
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}/{imageId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
      >
    >
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['listings']
              >
            >
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >
          >
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >
          >
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .listings(params3)(params4)(params5)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['listings']
            >
          >
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
    >
  >[0],
  params5: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
      >
    >
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<
                      ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                    >['listings']
                  >
                >
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['listings']
                >
              >
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                  >['listings']
                >
              >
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4, params5)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    params,
    params2,
    params3,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['testers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .testers(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['testers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['testers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    'PUT',
  ] as const
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['testers']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .testers(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['testers']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['testers']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['testers']
            >['put']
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
    getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationOptions<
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

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['testers']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .testers(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['testers']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['testers']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['testers']
            >['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['tracks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['tracks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['edits']
          >['tracks']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .tracks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['tracks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['tracks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['tracks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['tracks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['tracks']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['tracks']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['tracks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['tracks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    params,
    params2,
    params3,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['tracks']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .tracks(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['tracks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['tracks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    'PUT',
  ] as const
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['tracks']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .tracks(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['tracks']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['tracks']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['tracks']
            >['put']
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
    getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationOptions<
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

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']
            >['tracks']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .edits(params2)
        .tracks(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['edits']
                >['tracks']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['tracks']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['edits']
              >['tracks']
            >['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/generatedApks/{versionCode}',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .generatedApks(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts',
    params,
    keyArgs,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .inappproducts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameInappproducts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameInappproducts<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameInappproductsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameInappproductsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameInappproductsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ApplicationsPackageNameInappproductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .inappproducts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameInappproducts<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameInappproductsMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .inappproducts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameInappproductsSku<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameInappproductsSku<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameInappproductsSkuQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    'PUT',
  ] as const
}

export function getPutAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .inappproducts(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAndroidpublisherV3ApplicationsPackageNameInappproductsSku<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
            >['put']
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
    getPutAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationOptions<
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

export function getDeleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .inappproducts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameInappproductsSku<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationOptions<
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

export function getPatchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .inappproducts(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameInappproductsSku<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
            >['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuMutationOptions<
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

export function getPostAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/pricing:convertRegionPrices',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['pricing:convertRegionPrices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['pricing:convertRegionPrices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['pricing:convertRegionPrices']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['pricing:convertRegionPrices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        ['pricing:convertRegionPrices'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPrices<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['pricing:convertRegionPrices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidpublisher.v3.applications
              >['pricing:convertRegionPrices']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.androidpublisher.v3.applications
            >['pricing:convertRegionPrices']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.androidpublisher.v3.applications
            >['pricing:convertRegionPrices']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
    >['tokens']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/purchases/products/{productId}/tokens/{token}',
    params,
    params2,
    params3,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
          >['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
          >['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
    >['tokens']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
      >['tokens']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
            >['tokens']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .purchases.products(params2)
        .tokens(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
          >['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
          >['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
    >['tokens']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.androidpublisher.v3.applications
                  >['purchases']['products']
                >['tokens']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
        >['tokens']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
          >['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
          >['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
    >['tokens']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.androidpublisher.v3.applications
                  >['purchases']['products']
                >['tokens']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
        >['tokens']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
    >['tokens']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/purchases/subscriptions/{subscriptionId}/tokens/{token}',
    params,
    params2,
    params3,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
          >['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
          >['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
    >['tokens']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
      >['tokens']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                typeof client.androidpublisher.v3.applications
              >['purchases']['subscriptions']
            >['tokens']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .purchases.subscriptions(params2)
        .tokens(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
          >['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
          >['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
    >['tokens']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.androidpublisher.v3.applications
                  >['purchases']['subscriptions']
                >['tokens']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
        >['tokens']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
          >['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
          >['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
    >['tokens']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    typeof client.androidpublisher.v3.applications
                  >['purchases']['subscriptions']
                >['tokens']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
        >['tokens']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<
      typeof client.androidpublisher.v3.applications
    >['purchases']['subscriptionsv2']['tokens']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/purchases/subscriptionsv2/tokens/{token}',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['purchases']['subscriptionsv2']['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['purchases']['subscriptionsv2']['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<
      typeof client.androidpublisher.v3.applications
    >['purchases']['subscriptionsv2']['tokens']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        typeof client.androidpublisher.v3.applications
      >['purchases']['subscriptionsv2']['tokens']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              typeof client.androidpublisher.v3.applications
            >['purchases']['subscriptionsv2']['tokens']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryKey(
        params,
        params2,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .purchases.subscriptionsv2.tokens(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['purchases']['subscriptionsv2']['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['purchases']['subscriptionsv2']['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<
      typeof client.androidpublisher.v3.applications
    >['purchases']['subscriptionsv2']['tokens']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.androidpublisher.v3.applications
                >['purchases']['subscriptionsv2']['tokens']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['subscriptionsv2']['tokens']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['purchases']['subscriptionsv2']['tokens']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['purchases']['subscriptionsv2']['tokens']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<
      typeof client.androidpublisher.v3.applications
    >['purchases']['subscriptionsv2']['tokens']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  typeof client.androidpublisher.v3.applications
                >['purchases']['subscriptionsv2']['tokens']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['subscriptionsv2']['tokens']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<
      typeof client.androidpublisher.v3.applications
    >['purchases']['voidedpurchases']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/purchases/voidedpurchases',
    params,
    keyArgs,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['voidedpurchases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['voidedpurchases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<
      typeof client.androidpublisher.v3.applications
    >['purchases']['voidedpurchases']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.androidpublisher.v3.applications
          >['purchases']['voidedpurchases']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .purchases.voidedpurchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['voidedpurchases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['voidedpurchases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidpublisher.v3.applications
              >['purchases']['voidedpurchases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.androidpublisher.v3.applications
      >['purchases']['voidedpurchases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['voidedpurchases']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['voidedpurchases']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.androidpublisher.v3.applications
              >['purchases']['voidedpurchases']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.androidpublisher.v3.applications
      >['purchases']['voidedpurchases']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameReviewsQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/reviews',
    params,
    keyArgs,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameReviewsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameReviewsQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameReviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .reviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameReviews<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameReviewsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameReviews<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameReviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameReviewsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/reviews/{reviewId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .reviews(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameReviewsReviewId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['reviews']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameReviewsReviewId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['reviews']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions',
    params,
    keyArgs,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameSubscriptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3.applications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryKey>
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationOptions<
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

export function getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdMutationOptions<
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

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .basePlans(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['basePlans']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['basePlans']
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryKey(
        params,
        params2,
        params3,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .basePlans(params3)
        .offers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['offers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['basePlans']
      >['offers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['offers']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['basePlans']
      >['offers']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .basePlans(params3)
        .offers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['offers']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['basePlans']
            >['offers']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['basePlans']
            >['offers']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['basePlans']
      >['offers']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['basePlans']
            >['offers']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryKey(
        params,
        params2,
        params3,
        params4,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .basePlans(params3)
        .offers(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                  >['basePlans']
                >['offers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                  >['basePlans']
                >['offers']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
          >['basePlans']
        >['offers']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, params4, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
    'DELETE',
  ] as const
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['basePlans']
            >['offers']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .basePlans(params3)
        .offers(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                  >['basePlans']
                >['offers']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['offers']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['offers']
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
    getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
    'PATCH',
  ] as const
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
              >['basePlans']
            >['offers']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .subscriptions(params2)
        .basePlans(params3)
        .offers(params4)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
            >['basePlans']
          >['offers']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  params3: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
    >['basePlans']
  >[0],
  params4: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
      >['basePlans']
    >['offers']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<
                    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                  >['basePlans']
                >['offers']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['offers']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
                >['basePlans']
              >['offers']
            >['patch']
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
    getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3, params4)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants',
    params,
    params2,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
    >['variants']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryKey
    >
  >({
    queryKey: getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .systemApks(params2)
        .variants.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
              >['variants']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
      >['variants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
              >['variants']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
      >['variants']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsMutationKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants',
    'POST',
  ] as const
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .systemApks(params2)
        .variants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
              >['variants']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
            >['variants']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
            >['variants']['post']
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
    getPostAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsMutationOptions<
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

export function getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryKey(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>['variants']
  >[0],
) {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants/{variantId}',
    params,
    params2,
    params3,
  ] as const
}

export function getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>['variants']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
      >['variants']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
            >['variants']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryKey
    >
  >({
    queryKey:
      getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryKey(
        params,
        params2,
        params3,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher.v3
        .applications(params)
        .systemApks(params2)
        .variants(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>['variants']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
                >['variants']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
          >['variants']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>['variants']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
                >['variants']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getAndroidpublisherV3NameQueryKey(
  params: Parameters<typeof client.androidpublisher.v3>[0],
) {
  return ['androidpublisher', '/androidpublisher/v3/{name}', params] as const
}

export function getAndroidpublisherV3NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3NameQueryKey>
  >({
    queryKey: getAndroidpublisherV3NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher
        .v3(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3NameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3NameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteAndroidpublisherV3NameMutationKey() {
  return ['androidpublisher', '/androidpublisher/v3/{name}', 'DELETE'] as const
}

export function getDeleteAndroidpublisherV3NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAndroidpublisherV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAndroidpublisherV3Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAndroidpublisherV3NameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchAndroidpublisherV3NameMutationKey() {
  return ['androidpublisher', '/androidpublisher/v3/{name}', 'PATCH'] as const
}

export function getPatchAndroidpublisherV3NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchAndroidpublisherV3NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchAndroidpublisherV3Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchAndroidpublisherV3NameMutationOptions<TError, TOnMutateResult>(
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

export function getPostAndroidpublisherV3ParentExternalTransactionsMutationKey() {
  return ['androidpublisher', '/androidpublisher/v3/{parent}/externalTransactions', 'POST'] as const
}

export function getPostAndroidpublisherV3ParentExternalTransactionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ParentExternalTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher
        .v3(params)
        .externalTransactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ParentExternalTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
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
  const mutationDefaults = getPostAndroidpublisherV3ParentExternalTransactionsMutationOptions<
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

export function getPostAndroidpublisherV3ParentGrantsMutationKey() {
  return ['androidpublisher', '/androidpublisher/v3/{parent}/grants', 'POST'] as const
}

export function getPostAndroidpublisherV3ParentGrantsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[0]
      options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ParentGrantsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3(params).grants.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ParentGrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[0]
          options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAndroidpublisherV3ParentGrantsMutationOptions<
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

export function getAndroidpublisherV3ParentUsersQueryKey(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['androidpublisher', '/androidpublisher/v3/{parent}/users', params, keyArgs] as const
}

export function getAndroidpublisherV3ParentUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAndroidpublisherV3ParentUsersQueryKey>
  >({
    queryKey: getAndroidpublisherV3ParentUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.androidpublisher
        .v3(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAndroidpublisherV3ParentUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ParentUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAndroidpublisherV3ParentUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAndroidpublisherV3ParentUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAndroidpublisherV3ParentUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAndroidpublisherV3ParentUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAndroidpublisherV3ParentUsersMutationKey() {
  return ['androidpublisher', '/androidpublisher/v3/{parent}/users', 'POST'] as const
}

export function getPostAndroidpublisherV3ParentUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.androidpublisher.v3>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAndroidpublisherV3ParentUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.androidpublisher.v3(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAndroidpublisherV3ParentUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[0]
          options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAndroidpublisherV3ParentUsersMutationOptions<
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
