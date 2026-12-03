import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getGetCmsBlogs202609AuthorsKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors', keyArgs] as const
}

export function useGetCmsBlogs202609Authors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609Authors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsBlogs202609AuthorsKey() {
  return ['cms', '/cms/blogs/2026-09/authors', 'POST'] as const
}

export function usePostCmsBlogs202609Authors<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[0]
        options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[0]
            options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.post(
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

export function getPostCmsBlogs202609AuthorsBatchArchiveKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/archive', 'POST'] as const
}

export function usePostCmsBlogs202609AuthorsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.batch.archive.post(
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

export function getPostCmsBlogs202609AuthorsBatchCreateKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/create', 'POST'] as const
}

export function usePostCmsBlogs202609AuthorsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.batch.create.post(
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

export function getPostCmsBlogs202609AuthorsBatchReadKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/read', 'POST'] as const
}

export function usePostCmsBlogs202609AuthorsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.batch.read.post(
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

export function getPostCmsBlogs202609AuthorsBatchUpdateKey() {
  return ['cms', '/cms/blogs/2026-09/authors/batch/update', 'POST'] as const
}

export function usePostCmsBlogs202609AuthorsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.batch.update.post(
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

export function getPostCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupKey() {
  return ['cms', '/cms/blogs/2026-09/authors/multi-language/attach-to-lang-group', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsMultiLanguageAttachToLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['attach-to-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
          'attach-to-lang-group'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/authors/multi-language/create-language-variation',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsMultiLanguageCreateLanguageVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['create-language-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
          'create-language-variation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/authors/multi-language/detach-from-lang-group',
    'POST',
  ] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsMultiLanguageDetachFromLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['detach-from-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
          'detach-from-lang-group'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryKey() {
  return ['cms', '/cms/blogs/2026-09/authors/multi-language/set-new-lang-primary', 'PUT'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCmsBlogs202609AuthorsMultiLanguageSetNewLangPrimaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['set-new-lang-primary']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
          'set-new-lang-primary'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesKey() {
  return ['cms', '/cms/blogs/2026-09/authors/multi-language/update-languages', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609AuthorsMultiLanguageUpdateLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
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
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['authors']['multi-language']['update-languages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].authors['multi-language'][
          'update-languages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsBlogs202609AuthorsObjectIdKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors/{objectId}', params, keyArgs] as const
}

export function useGetCmsBlogs202609AuthorsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].authors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609AuthorsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].authors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsBlogs202609AuthorsObjectIdKey() {
  return ['cms', '/cms/blogs/2026-09/authors/{objectId}', 'DELETE'] as const
}

export function useDeleteCmsBlogs202609AuthorsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsBlogs202609AuthorsObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']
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
              ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .authors(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCmsBlogs202609AuthorsObjectIdKey() {
  return ['cms', '/cms/blogs/2026-09/authors/{objectId}', 'PATCH'] as const
}

export function usePatchCmsBlogs202609AuthorsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['authors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsBlogs202609AuthorsObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']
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
              ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['authors']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .authors(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
