import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getGetCmsBlogSettings202609SettingsKey(
  options?: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blog-settings/2026-09/settings', keyArgs] as const
}

export function useGetCmsBlogSettings202609Settings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms['blog-settings']['2026-09'].settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogSettings202609Settings<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms['blog-settings']['2026-09'].settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    'POST',
  ] as const
}

export function usePostCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
          'multi-language'
        ]['attach-to-lang-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function usePostCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
          'multi-language'
        ]['create-language-variation'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
    'POST',
  ] as const
}

export function usePostCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
          'multi-language'
        ]['detach-from-lang-group'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
    'PUT',
  ] as const
}

export function usePutCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
        >[0]
        options?: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
            >[0]
            options?: Parameters<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
          'multi-language'
        ]['set-new-lang-primary'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/update-languages',
    'POST',
  ] as const
}

export function usePostCmsBlogSettings202609SettingsMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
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
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
          'multi-language'
        ]['update-languages'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsBlogSettings202609SettingsBlogIdKey(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
) {
  return ['cms', '/cms/blog-settings/2026-09/settings/{blogId}', params] as const
}

export function useGetCmsBlogSettings202609SettingsBlogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsBlogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['blog-settings']['2026-09']
          .settings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogSettings202609SettingsBlogId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsBlogIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['blog-settings']['2026-09']
          .settings(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsBlogSettings202609SettingsBlogIdRevisionsKey(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blog-settings/2026-09/settings/{blogId}/revisions', params, keyArgs] as const
}

export function useGetCmsBlogSettings202609SettingsBlogIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsBlogIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['blog-settings']['2026-09']
          .settings(params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogSettings202609SettingsBlogIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsBlogIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']
            >['revisions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['blog-settings']['2026-09']
          .settings(params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdKey(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
  >[0],
) {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/{blogId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function useGetCmsBlogSettings202609SettingsBlogIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['blog-settings']['2026-09']
          .settings(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogSettings202609SettingsBlogIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms['blog-settings']['2026-09']
          .settings(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
