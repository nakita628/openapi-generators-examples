import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAndroidpublisherKey() {
  return ['androidpublisher'] as const
}

export function getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/internalappsharing/{packageName}/artifacts/apk',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications.internalappsharing>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsApkKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3.applications
          .internalappsharing(params)
          .artifacts.apk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/internalappsharing/{packageName}/artifacts/bundle',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications.internalappsharing>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidpublisherV3ApplicationsInternalappsharingPackageNameArtifactsBundleKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3.applications
          .internalappsharing(params)
          .artifacts.bundle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .deviceTierConfigs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigs<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .deviceTierConfigs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/deviceTierConfigs',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<
                typeof client.androidpublisher.v3.applications
              >['deviceTierConfigs']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.androidpublisher.v3.applications
              >['deviceTierConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .deviceTierConfigs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .deviceTierConfigs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['deviceTierConfigs']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameDeviceTierConfigsDeviceTierConfigIdKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .deviceTierConfigs(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits',
    'POST',
  ] as const
}

export function usePostAndroidpublisherV3ApplicationsPackageNameEdits<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ApplicationsPackageNameEditsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidpublisher.v3.applications>['edits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApks<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/externallyHosted',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksExternallyHostedKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks.externallyHosted.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/deobfuscationFiles/{deobfuscationFileType}',
    'POST',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeDeobfuscationFilesDeobfuscationFileTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks(params3)
          .deobfuscationFiles(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
        >['expansionFiles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks(params3)
          .expansionFiles(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['apks']
        >['expansionFiles']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks(params3)
          .expansionFiles(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
    'PUT',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks(params3)
          .expansionFiles(params4)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
    'POST',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks(params3)
          .expansionFiles(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/apks/{apkVersionCode}/expansionFiles/{expansionFileType}',
    'PATCH',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdApksApkVersionCodeExpansionFilesExpansionFileTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .apks(params3)
          .expansionFiles(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['bundles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundles<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['bundles']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .bundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/bundles',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .bundles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['countryAvailability']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .countryAvailability(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrack<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['edits']
        >['countryAvailability']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdCountryAvailabilityTrackKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .countryAvailability(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetails<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .details.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .details.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/details',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .details.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListings<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['listings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguage<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['listings']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
    'POST',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)(params4)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}',
    'DELETE',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/listings/{language}/{imageType}/{imageId}',
    'DELETE',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidpublisherV3ApplicationsPackageNameEditsEditIdListingsLanguageImageTypeImageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .listings(params3)(params4)(params5)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .testers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrack<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .testers(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .testers(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/testers/{track}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['testers']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTestersTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .testers(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['tracks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .tracks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracks<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['edits']
      >['tracks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .tracks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .tracks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrack<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .tracks(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .tracks(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/edits/{editId}/tracks/{track}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['edits']>['tracks']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAndroidpublisherV3ApplicationsPackageNameEditsEditIdTracksTrackKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .edits(params2)
          .tracks(params3)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .generatedApks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCode<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['generatedApks']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameGeneratedApksVersionCodeKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .generatedApks(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameInappproductsKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameInappproducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameInappproductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameInappproducts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameInappproductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameInappproductsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ApplicationsPackageNameInappproductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameInappproductsSku<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameInappproductsSku<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    'PUT',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/inappproducts/{sku}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['inappproducts']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAndroidpublisherV3ApplicationsPackageNameInappproductsSkuKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .inappproducts(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/pricing:convertRegionPrices',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidpublisherV3ApplicationsPackageNamePricingConvertRegionPricesKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          ['pricing:convertRegionPrices'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
        >['tokens']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.products(params2)
          .tokens(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensToken<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['products']
        >['tokens']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesProductsProductIdTokensTokenKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.products(params2)
          .tokens(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
        >['tokens']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.subscriptions(params2)
          .tokens(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensToken<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['purchases']['subscriptions']
        >['tokens']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsSubscriptionIdTokensTokenKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.subscriptions(params2)
          .tokens(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['subscriptionsv2']['tokens']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.subscriptionsv2.tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensToken<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          typeof client.androidpublisher.v3.applications
        >['purchases']['subscriptionsv2']['tokens']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesSubscriptionsv2TokensTokenKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.subscriptionsv2.tokens(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.androidpublisher.v3.applications
      >['purchases']['voidedpurchases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.voidedpurchases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchases<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        typeof client.androidpublisher.v3.applications
      >['purchases']['voidedpurchases']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNamePurchasesVoidedpurchasesKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .purchases.voidedpurchases.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameReviewsKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameReviews<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameReviews<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameReviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameReviewsReviewId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .reviews(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameReviewsReviewId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameReviewsReviewIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['reviews']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .reviews(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<
    ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}',
    'DELETE',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['basePlans']
      >['offers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffers<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['subscriptions']
        >['basePlans']
      >['offers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .offers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers',
    'POST',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .offers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .offers(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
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
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .offers(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
    'DELETE',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .offers(params4)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/subscriptions/{productId}/basePlans/{basePlanId}/offers/{offerId}',
    'PATCH',
  ] as const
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
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPatchAndroidpublisherV3ApplicationsPackageNameSubscriptionsProductIdBasePlansBasePlanIdOffersOfferIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .subscriptions(params2)
          .basePlans(params3)
          .offers(params4)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
      >['variants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .systemApks(params2)
          .variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariants<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
      >['variants']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsKey(
            params,
            params2,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .systemApks(params2)
          .variants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsKey() {
  return [
    'androidpublisher',
    '/androidpublisher/v3/applications/{packageName}/systemApks/{versionCode}/variants',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.androidpublisher.v3.applications>[0],
  params2: Parameters<ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .systemApks(params2)
          .variants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdKey(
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

export function useGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .systemApks(params2)
          .variants(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.androidpublisher.v3.applications>['systemApks']
        >['variants']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ApplicationsPackageNameSystemApksVersionCodeVariantsVariantIdKey(
            params,
            params2,
            params3,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3
          .applications(params)
          .systemApks(params2)
          .variants(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAndroidpublisherV3NameKey(
  params: Parameters<typeof client.androidpublisher.v3>[0],
) {
  return ['androidpublisher', '/androidpublisher/v3/{name}', params] as const
}

export function useGetAndroidpublisherV3Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3NameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3NameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAndroidpublisherV3NameKey() {
  return ['androidpublisher', '/androidpublisher/v3/{name}', 'DELETE'] as const
}

export function useDeleteAndroidpublisherV3Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAndroidpublisherV3NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher
          .v3(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAndroidpublisherV3NameKey() {
  return ['androidpublisher', '/androidpublisher/v3/{name}', 'PATCH'] as const
}

export function usePatchAndroidpublisherV3Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAndroidpublisherV3NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher
          .v3(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ParentExternalTransactionsKey() {
  return ['androidpublisher', '/androidpublisher/v3/{parent}/externalTransactions', 'POST'] as const
}

export function usePostAndroidpublisherV3ParentExternalTransactions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ParentExternalTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.androidpublisher.v3>['externalTransactions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher
          .v3(params)
          .externalTransactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ParentGrantsKey() {
  return ['androidpublisher', '/androidpublisher/v3/{parent}/grants', 'POST'] as const
}

export function usePostAndroidpublisherV3ParentGrants<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ParentGrantsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[0]
            options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['grants']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher
          .v3(params)
          .grants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAndroidpublisherV3ParentUsersKey(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['androidpublisher', '/androidpublisher/v3/{parent}/users', params, keyArgs] as const
}

export function useGetAndroidpublisherV3ParentUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ParentUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAndroidpublisherV3ParentUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAndroidpublisherV3ParentUsersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.androidpublisher.v3(params).users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAndroidpublisherV3ParentUsersKey() {
  return ['androidpublisher', '/androidpublisher/v3/{parent}/users', 'POST'] as const
}

export function usePostAndroidpublisherV3ParentUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.androidpublisher.v3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAndroidpublisherV3ParentUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.androidpublisher.v3>['users']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[0]
        options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[0]
            options?: Parameters<ReturnType<typeof client.androidpublisher.v3>['users']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.androidpublisher
          .v3(params)
          .users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
