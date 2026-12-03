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

export function getCmsPages202609LandingPagesQueryKey(
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages', keyArgs] as const
}

export function getCmsPages202609LandingPagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsPages202609LandingPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsPages202609LandingPagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCmsPages202609LandingPagesMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[0]
      options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[0]
          options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsPages202609LandingPagesMutationOptions<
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

export function getPostCmsPages202609LandingPagesAbTestCreateVariationMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/ab-test/create-variation', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesAbTestCreateVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesAbTestCreateVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']['ab-test'][
        'create-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesAbTestCreateVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['create-variation']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesAbTestCreateVariationMutationOptions<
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

export function getPostCmsPages202609LandingPagesAbTestEndMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/ab-test/end', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesAbTestEndMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesAbTestEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
        'ab-test'
      ].end.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesAbTestEnd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']>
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['end']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesAbTestEndMutationOptions<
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

export function getPostCmsPages202609LandingPagesAbTestRerunMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/ab-test/rerun', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesAbTestRerunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesAbTestRerunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'][
        'ab-test'
      ].rerun.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesAbTestRerun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']>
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['ab-test']['rerun']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesAbTestRerunMutationOptions<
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

export function getPostCmsPages202609LandingPagesBatchArchiveMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/archive', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']>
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['archive']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesBatchArchiveMutationOptions<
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

export function getPostCmsPages202609LandingPagesBatchCreateMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/create', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']>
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['create']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesBatchCreateMutationOptions<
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

export function getPostCmsPages202609LandingPagesBatchReadMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/read', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']>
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['read']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesBatchReadMutationOptions<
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

export function getPostCmsPages202609LandingPagesBatchUpdateMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/batch/update', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']>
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['batch']['update']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesBatchUpdateMutationOptions<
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

export function getPostCmsPages202609LandingPagesCloneMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/clone', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].clone.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesClone<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>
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
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['clone']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesCloneMutationOptions<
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

export function getCmsPages202609LandingPagesFoldersQueryKey(
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/folders', keyArgs] as const
}

export function getCmsPages202609LandingPagesFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesFoldersQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesFoldersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].folders.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesFolders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesFoldersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesFolders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesFoldersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsPages202609LandingPagesFoldersMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesFoldersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].folders.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesFolders<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>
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
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesFoldersMutationOptions<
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

export function getPostCmsPages202609LandingPagesFoldersBatchArchiveMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/archive', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesFoldersBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesFoldersBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09'][
        'landing-pages'
      ].folders.batch.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesFoldersBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['archive']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesFoldersBatchArchiveMutationOptions<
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

export function getPostCmsPages202609LandingPagesFoldersBatchCreateMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/create', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesFoldersBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesFoldersBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09'][
        'landing-pages'
      ].folders.batch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesFoldersBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['create']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesFoldersBatchCreateMutationOptions<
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

export function getPostCmsPages202609LandingPagesFoldersBatchReadMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/read', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesFoldersBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesFoldersBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09'][
        'landing-pages'
      ].folders.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesFoldersBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['read']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesFoldersBatchReadMutationOptions<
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

export function getPostCmsPages202609LandingPagesFoldersBatchUpdateMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/batch/update', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesFoldersBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesFoldersBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09'][
        'landing-pages'
      ].folders.batch.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesFoldersBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']['batch']['update']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesFoldersBatchUpdateMutationOptions<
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

export function getCmsPages202609LandingPagesFoldersObjectIdQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/{objectId}', params, keyArgs] as const
}

export function getCmsPages202609LandingPagesFoldersObjectIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesFoldersObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']
        .folders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesFoldersObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesFoldersObjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesFoldersObjectId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesFoldersObjectIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsPages202609LandingPagesFoldersObjectIdMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/{objectId}', 'DELETE'] as const
}

export function getDeleteCmsPages202609LandingPagesFoldersObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsPages202609LandingPagesFoldersObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']
        .folders(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsPages202609LandingPagesFoldersObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['delete']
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
  const mutationDefaults = getDeleteCmsPages202609LandingPagesFoldersObjectIdMutationOptions<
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

export function getPatchCmsPages202609LandingPagesFoldersObjectIdMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/folders/{objectId}', 'PATCH'] as const
}

export function getPatchCmsPages202609LandingPagesFoldersObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsPages202609LandingPagesFoldersObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']
        .folders(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsPages202609LandingPagesFoldersObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['patch']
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
  const mutationDefaults = getPatchCmsPages202609LandingPagesFoldersObjectIdMutationOptions<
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

export function getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions',
    params,
    keyArgs,
  ] as const
}

export function getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
          >['revisions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']
        .folders(params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesFoldersObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
      >['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesFoldersObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
        >['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
      >['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesFoldersObjectIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
) {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']
        .folders(params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
                >['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
                >['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/folders/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function getPostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
            >['revisions']
          >['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']
        .folders(params)
        .revisions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['folders']>['revisions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
                >['revisions']
              >['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']['folders']
              >['revisions']
            >['restore']['post']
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
    getPostCmsPages202609LandingPagesFoldersObjectIdRevisionsRevisionIdRestoreMutationOptions<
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

export function getPostCmsPages202609LandingPagesMultiLanguageAttachToLangGroupMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/attach-to-lang-group',
    'POST',
  ] as const
}

export function getPostCmsPages202609LandingPagesMultiLanguageAttachToLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesMultiLanguageAttachToLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']['multi-language'][
        'attach-to-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['attach-to-lang-group']['post']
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
    getPostCmsPages202609LandingPagesMultiLanguageAttachToLangGroupMutationOptions<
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

export function getPostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function getPostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']['multi-language'][
        'create-language-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['create-language-variation']['post']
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
    getPostCmsPages202609LandingPagesMultiLanguageCreateLanguageVariationMutationOptions<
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

export function getPostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/detach-from-lang-group',
    'POST',
  ] as const
}

export function getPostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']['multi-language'][
        'detach-from-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['detach-from-lang-group']['post']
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
    getPostCmsPages202609LandingPagesMultiLanguageDetachFromLangGroupMutationOptions<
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

export function getPutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/set-new-lang-primary',
    'PUT',
  ] as const
}

export function getPutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']['multi-language'][
        'set-new-lang-primary'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['set-new-lang-primary']['put']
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
    getPutCmsPages202609LandingPagesMultiLanguageSetNewLangPrimaryMutationOptions<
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

export function getPostCmsPages202609LandingPagesMultiLanguageUpdateLanguagesMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/multi-language/update-languages',
    'POST',
  ] as const
}

export function getPostCmsPages202609LandingPagesMultiLanguageUpdateLanguagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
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
          (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesMultiLanguageUpdateLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages']['multi-language'][
        'update-languages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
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
              (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['multi-language']['update-languages']['post']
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
    getPostCmsPages202609LandingPagesMultiLanguageUpdateLanguagesMutationOptions<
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

export function getPostCmsPages202609LandingPagesScheduleMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/schedule', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['landing-pages'].schedule.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>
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
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['landing-pages']['schedule']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesScheduleMutationOptions<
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

export function getCmsPages202609LandingPagesObjectIdQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}', params, keyArgs] as const
}

export function getCmsPages202609LandingPagesObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesObjectIdQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsPages202609LandingPagesObjectIdMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}', 'DELETE'] as const
}

export function getDeleteCmsPages202609LandingPagesObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsPages202609LandingPagesObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsPages202609LandingPagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['delete']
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
  const mutationDefaults = getDeleteCmsPages202609LandingPagesObjectIdMutationOptions<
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

export function getPatchCmsPages202609LandingPagesObjectIdMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}', 'PATCH'] as const
}

export function getPatchCmsPages202609LandingPagesObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsPages202609LandingPagesObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsPages202609LandingPagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['patch']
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
  const mutationDefaults = getPatchCmsPages202609LandingPagesObjectIdMutationOptions<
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

export function getCmsPages202609LandingPagesObjectIdDraftQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
) {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft', params] as const
}

export function getCmsPages202609LandingPagesObjectIdDraftQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesObjectIdDraftQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesObjectIdDraftQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesObjectIdDraft<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdDraftQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesObjectIdDraft<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdDraftQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCmsPages202609LandingPagesObjectIdDraftMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft', 'PATCH'] as const
}

export function getPatchCmsPages202609LandingPagesObjectIdDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsPages202609LandingPagesObjectIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .draft.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsPages202609LandingPagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['patch']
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
  const mutationDefaults = getPatchCmsPages202609LandingPagesObjectIdDraftMutationOptions<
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

export function getPostCmsPages202609LandingPagesObjectIdDraftPushLiveMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft/push-live', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesObjectIdDraftPushLiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']
        >['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['push-live']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']
        >['draft']['push-live']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']
        >['draft']['push-live']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesObjectIdDraftPushLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .draft['push-live'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesObjectIdDraftPushLive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.cms.pages)['2026-09']['landing-pages']
        >['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']
              >['draft']['push-live']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['push-live']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['push-live']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesObjectIdDraftPushLiveMutationOptions<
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

export function getPostCmsPages202609LandingPagesObjectIdDraftResetMutationKey() {
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/draft/reset', 'POST'] as const
}

export function getPostCmsPages202609LandingPagesObjectIdDraftResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['landing-pages']
          >['draft']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesObjectIdDraftResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .draft.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesObjectIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['landing-pages']
              >['draft']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['landing-pages']
            >['draft']['reset']['post']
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
  const mutationDefaults = getPostCmsPages202609LandingPagesObjectIdDraftResetMutationOptions<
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

export function getCmsPages202609LandingPagesObjectIdRevisionsQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/landing-pages/{objectId}/revisions', params, keyArgs] as const
}

export function getCmsPages202609LandingPagesObjectIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesObjectIdRevisionsQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesObjectIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
) {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609LandingPagesObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609LandingPagesObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609LandingPagesObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .revisions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore']['post']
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
    getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreMutationOptions<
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

export function getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/landing-pages/{objectId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
          >['restore-to-draft']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore-to-draft']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore-to-draft']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['landing-pages'](params)
        .revisions(params2)
        ['restore-to-draft'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['landing-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
              >['restore-to-draft']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore-to-draft']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['landing-pages']>['revisions']
            >['restore-to-draft']['post']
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
    getPostCmsPages202609LandingPagesObjectIdRevisionsRevisionIdRestoreToDraftMutationOptions<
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

export function getCmsPages202609SitePagesQueryKey(
  options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/site-pages', keyArgs] as const
}

export function getCmsPages202609SitePagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609SitePagesQueryKey>
  >({
    queryKey: getCmsPages202609SitePagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609SitePages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsPages202609SitePagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsPages202609SitePages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsPages202609SitePagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCmsPages202609SitePagesMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages', 'POST'] as const
}

export function getPostCmsPages202609SitePagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[0]
      options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[0]
          options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsPages202609SitePagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCmsPages202609SitePagesAbTestCreateVariationMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/ab-test/create-variation', 'POST'] as const
}

export function getPostCmsPages202609SitePagesAbTestCreateVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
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
          (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesAbTestCreateVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['ab-test'][
        'create-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesAbTestCreateVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['create-variation']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesAbTestCreateVariationMutationOptions<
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

export function getPostCmsPages202609SitePagesAbTestEndMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/ab-test/end', 'POST'] as const
}

export function getPostCmsPages202609SitePagesAbTestEndMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesAbTestEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['ab-test'].end.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesAbTestEnd<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']>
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
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['end']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesAbTestEndMutationOptions<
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

export function getPostCmsPages202609SitePagesAbTestRerunMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/ab-test/rerun', 'POST'] as const
}

export function getPostCmsPages202609SitePagesAbTestRerunMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesAbTestRerunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['ab-test'].rerun.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesAbTestRerun<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']>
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
              (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['ab-test']['rerun']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesAbTestRerunMutationOptions<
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

export function getPostCmsPages202609SitePagesBatchArchiveMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/archive', 'POST'] as const
}

export function getPostCmsPages202609SitePagesBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']>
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
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['archive']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesBatchArchiveMutationOptions<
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

export function getPostCmsPages202609SitePagesBatchCreateMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/create', 'POST'] as const
}

export function getPostCmsPages202609SitePagesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']>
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
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['create']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesBatchCreateMutationOptions<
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

export function getPostCmsPages202609SitePagesBatchReadMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/read', 'POST'] as const
}

export function getPostCmsPages202609SitePagesBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']>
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
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['read']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesBatchReadMutationOptions<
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

export function getPostCmsPages202609SitePagesBatchUpdateMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/batch/update', 'POST'] as const
}

export function getPostCmsPages202609SitePagesBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']>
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
              (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['batch']['update']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesBatchUpdateMutationOptions<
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

export function getPostCmsPages202609SitePagesCloneMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/clone', 'POST'] as const
}

export function getPostCmsPages202609SitePagesCloneMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[0]
      options?: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesCloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].clone.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesClone<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']>[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['clone']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesCloneMutationOptions<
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

export function getPostCmsPages202609SitePagesMultiLanguageAttachToLangGroupMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/attach-to-lang-group',
    'POST',
  ] as const
}

export function getPostCmsPages202609SitePagesMultiLanguageAttachToLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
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
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesMultiLanguageAttachToLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
        'attach-to-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['attach-to-lang-group']['post']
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
    getPostCmsPages202609SitePagesMultiLanguageAttachToLangGroupMutationOptions<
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

export function getPostCmsPages202609SitePagesMultiLanguageCreateLanguageVariationMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function getPostCmsPages202609SitePagesMultiLanguageCreateLanguageVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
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
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesMultiLanguageCreateLanguageVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
        'create-language-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['create-language-variation']['post']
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
    getPostCmsPages202609SitePagesMultiLanguageCreateLanguageVariationMutationOptions<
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

export function getPostCmsPages202609SitePagesMultiLanguageDetachFromLangGroupMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/detach-from-lang-group',
    'POST',
  ] as const
}

export function getPostCmsPages202609SitePagesMultiLanguageDetachFromLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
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
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesMultiLanguageDetachFromLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
        'detach-from-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['detach-from-lang-group']['post']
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
    getPostCmsPages202609SitePagesMultiLanguageDetachFromLangGroupMutationOptions<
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

export function getPutCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/multi-language/set-new-lang-primary',
    'PUT',
  ] as const
}

export function getPutCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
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
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
        'set-new-lang-primary'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsPages202609SitePagesMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['set-new-lang-primary']['put']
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
    getPutCmsPages202609SitePagesMultiLanguageSetNewLangPrimaryMutationOptions<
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

export function getPostCmsPages202609SitePagesMultiLanguageUpdateLanguagesMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/multi-language/update-languages', 'POST'] as const
}

export function getPostCmsPages202609SitePagesMultiLanguageUpdateLanguagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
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
          (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesMultiLanguageUpdateLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages']['multi-language'][
        'update-languages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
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
              (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['multi-language']['update-languages']['post']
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
    getPostCmsPages202609SitePagesMultiLanguageUpdateLanguagesMutationOptions<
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

export function getPostCmsPages202609SitePagesScheduleMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/schedule', 'POST'] as const
}

export function getPostCmsPages202609SitePagesScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>[0]
      options?: Parameters<
        (typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']['site-pages'].schedule.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>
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
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.pages)['2026-09']['site-pages']['schedule']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesScheduleMutationOptions<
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

export function getCmsPages202609SitePagesObjectIdQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}', params, keyArgs] as const
}

export function getCmsPages202609SitePagesObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609SitePagesObjectIdQueryKey>
  >({
    queryKey: getCmsPages202609SitePagesObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609SitePagesObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609SitePagesObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609SitePagesObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609SitePagesObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsPages202609SitePagesObjectIdMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}', 'DELETE'] as const
}

export function getDeleteCmsPages202609SitePagesObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsPages202609SitePagesObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsPages202609SitePagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['delete']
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
  const mutationDefaults = getDeleteCmsPages202609SitePagesObjectIdMutationOptions<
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

export function getPatchCmsPages202609SitePagesObjectIdMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}', 'PATCH'] as const
}

export function getPatchCmsPages202609SitePagesObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsPages202609SitePagesObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsPages202609SitePagesObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['patch']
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
  const mutationDefaults = getPatchCmsPages202609SitePagesObjectIdMutationOptions<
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

export function getCmsPages202609SitePagesObjectIdDraftQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
) {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft', params] as const
}

export function getCmsPages202609SitePagesObjectIdDraftQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609SitePagesObjectIdDraftQueryKey>
  >({
    queryKey: getCmsPages202609SitePagesObjectIdDraftQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .draft.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609SitePagesObjectIdDraft<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609SitePagesObjectIdDraftQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609SitePagesObjectIdDraft<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdDraftQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609SitePagesObjectIdDraftQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchCmsPages202609SitePagesObjectIdDraftMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft', 'PATCH'] as const
}

export function getPatchCmsPages202609SitePagesObjectIdDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsPages202609SitePagesObjectIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .draft.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsPages202609SitePagesObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['patch']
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
  const mutationDefaults = getPatchCmsPages202609SitePagesObjectIdDraftMutationOptions<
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

export function getPostCmsPages202609SitePagesObjectIdDraftPushLiveMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft/push-live', 'POST'] as const
}

export function getPostCmsPages202609SitePagesObjectIdDraftPushLiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.cms.pages)['2026-09']['site-pages']
          >['draft']['push-live']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['push-live']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['push-live']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesObjectIdDraftPushLiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .draft['push-live'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesObjectIdDraftPushLive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['site-pages']
              >['draft']['push-live']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['site-pages']
            >['draft']['push-live']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.cms.pages)['2026-09']['site-pages']
            >['draft']['push-live']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesObjectIdDraftPushLiveMutationOptions<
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

export function getPostCmsPages202609SitePagesObjectIdDraftResetMutationKey() {
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/draft/reset', 'POST'] as const
}

export function getPostCmsPages202609SitePagesObjectIdDraftResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesObjectIdDraftResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .draft.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesObjectIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.cms.pages)['2026-09']['site-pages']
              >['draft']['reset']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['draft']['reset']['post']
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
  const mutationDefaults = getPostCmsPages202609SitePagesObjectIdDraftResetMutationOptions<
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

export function getCmsPages202609SitePagesObjectIdRevisionsQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/pages/2026-09/site-pages/{objectId}/revisions', params, keyArgs] as const
}

export function getCmsPages202609SitePagesObjectIdRevisionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609SitePagesObjectIdRevisionsQueryKey>
  >({
    queryKey: getCmsPages202609SitePagesObjectIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609SitePagesObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609SitePagesObjectIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609SitePagesObjectIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdRevisionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609SitePagesObjectIdRevisionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryKey(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
) {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsPages202609SitePagesObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsPages202609SitePagesObjectIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsPages202609SitePagesObjectIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .revisions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['restore']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore']['post']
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
    getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreMutationOptions<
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

export function getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftMutationKey() {
  return [
    'cms',
    '/cms/pages/2026-09/site-pages/{objectId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
          >['restore-to-draft']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore-to-draft']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore-to-draft']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.pages['2026-09']
        ['site-pages'](params)
        .revisions(params2)
        ['restore-to-draft'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.pages)['2026-09']['site-pages']>[0],
  params2: Parameters<
    ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
              >['restore-to-draft']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore-to-draft']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.cms.pages)['2026-09']['site-pages']>['revisions']
            >['restore-to-draft']['post']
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
    getPostCmsPages202609SitePagesObjectIdRevisionsRevisionIdRestoreToDraftMutationOptions<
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
