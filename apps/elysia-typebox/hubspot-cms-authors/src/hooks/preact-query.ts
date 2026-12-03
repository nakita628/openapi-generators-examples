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

export function getCmsBlogs202609AuthorsQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors', keyArgs] as const
}

export function getCmsBlogs202609AuthorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609AuthorsQueryKey>
  >({
    queryKey: getCmsBlogs202609AuthorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609Authors<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCmsBlogs202609AuthorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609Authors<
  TData = Extract<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCmsBlogs202609AuthorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCmsBlogs202609AuthorsMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors', 'POST'] as const
}

export function getPostCmsBlogs202609AuthorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609Authors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[0]
          options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCmsBlogs202609AuthorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCmsBlogs202609AuthorsBatchArchiveMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/archive', 'POST'] as const
}

export function getPostCmsBlogs202609AuthorsBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.batch.archive.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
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
  const mutationDefaults = getPostCmsBlogs202609AuthorsBatchArchiveMutationOptions<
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

export function getPostCmsBlogs202609AuthorsBatchCreateMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/create', 'POST'] as const
}

export function getPostCmsBlogs202609AuthorsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.batch.create.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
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
  const mutationDefaults = getPostCmsBlogs202609AuthorsBatchCreateMutationOptions<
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

export function getPostCmsBlogs202609AuthorsBatchReadMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/read', 'POST'] as const
}

export function getPostCmsBlogs202609AuthorsBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.batch.read.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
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
  const mutationDefaults = getPostCmsBlogs202609AuthorsBatchReadMutationOptions<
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

export function getPostCmsBlogs202609AuthorsBatchUpdateMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/update', 'POST'] as const
}

export function getPostCmsBlogs202609AuthorsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors.batch.update.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']>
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
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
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
  const mutationDefaults = getPostCmsBlogs202609AuthorsBatchUpdateMutationOptions<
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

export function getPostCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/multi-language/attach-to-lang-group', 'POST'] as const
}

export function getPostCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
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
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
        'attach-to-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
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
    getPostCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupMutationOptions<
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

export function getPostCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationMutationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/authors/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function getPostCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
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
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
        'create-language-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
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
    getPostCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationMutationOptions<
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

export function getPostCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupMutationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/authors/multi-language/detach-from-lang-group',
    'POST',
  ] as const
}

export function getPostCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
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
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
        'detach-from-lang-group'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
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
    getPostCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupMutationOptions<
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

export function getPutCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/multi-language/set-new-lang-primary', 'PUT'] as const
}

export function getPutCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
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
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
        'set-new-lang-primary'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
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
  const mutationDefaults = getPutCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryMutationOptions<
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

export function getPostCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/multi-language/update-languages', 'POST'] as const
}

export function getPostCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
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
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
        'update-languages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCmsBlogs202609AuthorsMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
          >[0]
          options?: Parameters<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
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
  const mutationDefaults = getPostCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesMutationOptions<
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

export function getCmsBlogs202609AuthorsObjectIdQueryKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors/{objectId}', params, keyArgs] as const
}

export function getCmsBlogs202609AuthorsObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCmsBlogs202609AuthorsObjectIdQueryKey>
  >({
    queryKey: getCmsBlogs202609AuthorsObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .authors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCmsBlogs202609AuthorsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCmsBlogs202609AuthorsObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCmsBlogs202609AuthorsObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCmsBlogs202609AuthorsObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCmsBlogs202609AuthorsObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCmsBlogs202609AuthorsObjectIdMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/{objectId}', 'DELETE'] as const
}

export function getDeleteCmsBlogs202609AuthorsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCmsBlogs202609AuthorsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09']
        .authors(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCmsBlogs202609AuthorsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']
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
  const mutationDefaults = getDeleteCmsBlogs202609AuthorsObjectIdMutationOptions<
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

export function getPatchCmsBlogs202609AuthorsObjectIdMutationKey() {
  return ['cms', '/cms/blogs/2026-09/authors/{objectId}', 'PATCH'] as const
}

export function getPatchCmsBlogs202609AuthorsObjectIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCmsBlogs202609AuthorsObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cms.blogs['2026-09'].authors(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCmsBlogs202609AuthorsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>[0]
          options?: Parameters<
            ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']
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
  const mutationDefaults = getPatchCmsBlogs202609AuthorsObjectIdMutationOptions<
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
