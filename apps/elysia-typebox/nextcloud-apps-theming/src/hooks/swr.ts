import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getGetIndexPhpAppsThemingImageKeyKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/apps/theming/image/{key}', params, keyArgs] as const
}

export function useGetIndexPhpAppsThemingImageKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingImageKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .image(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsThemingImageKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['image']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingImageKeyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['image']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .image(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAppsThemingManifestAppKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0],
) {
  return ['index.php', '/index.php/apps/theming/manifest/{app}', params] as const
}

export function useGetIndexPhpAppsThemingManifestApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingManifestAppKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .manifest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsThemingManifestApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['manifest']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingManifestAppKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['manifest']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .manifest(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAppsThemingFaviconAppKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0],
) {
  return ['index.php', '/index.php/apps/theming/favicon/{app}', params] as const
}

export function useGetIndexPhpAppsThemingFaviconApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingFaviconAppKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .favicon(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsThemingFaviconApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['favicon']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingFaviconAppKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['favicon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .favicon(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAppsThemingIconAppKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0],
) {
  return ['index.php', '/index.php/apps/theming/icon/{app}', params] as const
}

export function useGetIndexPhpAppsThemingIconApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingIconAppKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .icon(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsThemingIconApp<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['icon']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingIconAppKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['icon']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .icon(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAppsThemingImgAppImageKey(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['img']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>[0],
) {
  return ['index.php', '/index.php/apps/theming/img/{app}/{image}', params, params2] as const
}

export function useGetIndexPhpAppsThemingImgAppImage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingImgAppImageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .img(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsThemingImgAppImage<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingImgAppImageKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['img']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming
          .img(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIndexPhpAppsThemingBackgroundKey() {
  return ['index.php', '/index.php/apps/theming/background'] as const
}

export function useGetIndexPhpAppsThemingBackground<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['index.php']['apps']['theming']['background']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingBackgroundKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming.background.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpAppsThemingBackground<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['index.php']['apps']['theming']['background']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpAppsThemingBackgroundKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['index.php']['apps']['theming']['background']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['index.php'].apps.theming.background.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIndexPhpAppsThemingBackgroundTypeKey() {
  return ['index.php', '/index.php/apps/theming/background/{type}', 'POST'] as const
}

export function usePostIndexPhpAppsThemingBackgroundType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['apps']['theming']['background']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexPhpAppsThemingBackgroundTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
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
              ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['index.php']['apps']['theming']['background']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].apps.theming
          .background(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIndexPhpAppsThemingBackgroundCustomKey() {
  return ['index.php', '/index.php/apps/theming/background/custom', 'DELETE'] as const
}

export function useDeleteIndexPhpAppsThemingBackgroundCustom<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['apps']['theming']['background']['custom']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
      >[0]
      options: Parameters<
        (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIndexPhpAppsThemingBackgroundCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
        >[0]
        options: Parameters<
          (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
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
              (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
            >[0]
            options: Parameters<
              (typeof client)['index.php']['apps']['theming']['background']['custom']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['index.php'].apps.theming.background.custom.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableKey() {
  return ['ocs', '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}/enable', 'PUT'] as const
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
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsThemingApiV1ThemeThemeIdEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['enable']['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['enable']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.theming.api.v1
          .theme(params)
          .enable.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsThemingApiV1ThemeThemeIdKey() {
  return ['ocs', '/ocs/v2.php/apps/theming/api/v1/theme/{themeId}', 'DELETE'] as const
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
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsThemingApiV1ThemeThemeIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['theming']['api']['v1']['theme']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.theming.api.v1
          .theme(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
