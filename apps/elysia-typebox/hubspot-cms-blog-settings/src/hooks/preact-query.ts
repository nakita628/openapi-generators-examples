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

export function getCmsKey() {
  return ['cms'] as const
}

export function getCmsBlogSettings202609SettingsQueryKey(
  options?: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blog-settings/2026-09/settings', keyArgs] as const
}

export function getCmsBlogSettings202609SettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogSettings202609SettingsQueryKey>
  >({
    queryKey: getCmsBlogSettings202609SettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09'].settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogSettings202609Settings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogSettings202609SettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogSettings202609Settings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogSettings202609SettingsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupMutationKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/attach-to-lang-group',
    'POST',
  ] as const
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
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
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
        'multi-language'
      ]['attach-to-lang-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['attach-to-lang-group']['post']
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
    getPostCmsBlogSettings202609SettingsMultiLanguageAttachToLangGroupMutationOptions<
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

export function getPostCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationMutationKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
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
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
        'multi-language'
      ]['create-language-variation'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['create-language-variation']['post']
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
    getPostCmsBlogSettings202609SettingsMultiLanguageCreateLanguageVariationMutationOptions<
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

export function getPostCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupMutationKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/detach-from-lang-group',
    'POST',
  ] as const
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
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
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
        'multi-language'
      ]['detach-from-lang-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['detach-from-lang-group']['post']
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
    getPostCmsBlogSettings202609SettingsMultiLanguageDetachFromLangGroupMutationOptions<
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

export function getPutCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryMutationKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/set-new-lang-primary',
    'PUT',
  ] as const
}

export function getPutCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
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
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
        'multi-language'
      ]['set-new-lang-primary'].put(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
          >[0]
          options?: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['set-new-lang-primary']['put']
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
    getPutCmsBlogSettings202609SettingsMultiLanguageSetNewLangPrimaryMutationOptions<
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

export function getPostCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesMutationKey() {
  return [
    'cms',
    '/cms/blog-settings/2026-09/settings/multi-language/update-languages',
    'POST',
  ] as const
}

export function getPostCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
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
          (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09'].settings[
        'multi-language'
      ]['update-languages'].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms)['blog-settings']['2026-09']['settings']['multi-language']['update-languages']['post']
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
    getPostCmsBlogSettings202609SettingsMultiLanguageUpdateLanguagesMutationOptions<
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

export function getCmsBlogSettings202609SettingsBlogIdQueryKey(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
) {
  return ['cms', '/cms/blog-settings/2026-09/settings/{blogId}', params] as const
}

export function getCmsBlogSettings202609SettingsBlogIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdQueryKey>
  >({
    queryKey: getCmsBlogSettings202609SettingsBlogIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09']
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogSettings202609SettingsBlogId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogSettings202609SettingsBlogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogSettings202609SettingsBlogId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogSettings202609SettingsBlogIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsBlogSettings202609SettingsBlogIdRevisionsQueryKey(
  params: Parameters<(typeof client.cms)['blog-settings']['2026-09']['settings']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blog-settings/2026-09/settings/{blogId}/revisions', params, keyArgs] as const
}

export function getCmsBlogSettings202609SettingsBlogIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdRevisionsQueryKey>
  >({
    queryKey: getCmsBlogSettings202609SettingsBlogIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09']
        .settings(params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogSettings202609SettingsBlogIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogSettings202609SettingsBlogIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogSettings202609SettingsBlogIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogSettings202609SettingsBlogIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryKey(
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

export function getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
    >['get']
  >[0],
) {
  return queryOptions<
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
    TError,
    TData,
    ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms['blog-settings']['2026-09']
        .settings(params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogSettings202609SettingsBlogIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogSettings202609SettingsBlogIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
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
        TError,
        TData,
        ReturnType<typeof getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms)['blog-settings']['2026-09']['settings']>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogSettings202609SettingsBlogIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
