import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCmsKey() {
  return ['cms'] as const
}

export function getGetCmsBlogs202609AuthorsCursorKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors/cursor', keyArgs] as const
}

export function useGetCmsBlogs202609AuthorsCursor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsCursorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609AuthorsCursor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsCursorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].authors.cursor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsBlogs202609AuthorsCursorQueryKey(
  options?: Parameters<
    (typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/authors/cursor/query', keyArgs] as const
}

export function useGetCmsBlogs202609AuthorsCursorQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsCursorQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.blogs['2026-09'].authors.cursor.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609AuthorsCursorQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609AuthorsCursorQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['authors']['cursor']['query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.blogs['2026-09'].authors.cursor.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsBlogs202609PostsKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts', keyArgs] as const
}

export function useGetCmsBlogs202609Posts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609Posts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsKey() {
  return ['cms', '/cms/blogs/2026-09/posts', 'POST'] as const
}

export function usePostCmsBlogs202609Posts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[0]
        options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[0]
            options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsBatchArchiveKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/archive', 'POST'] as const
}

export function usePostCmsBlogs202609PostsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['archive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.batch.archive.post(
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

export function getPostCmsBlogs202609PostsBatchCreateKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/create', 'POST'] as const
}

export function usePostCmsBlogs202609PostsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['create']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.batch.create.post(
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

export function getPostCmsBlogs202609PostsBatchReadKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/read', 'POST'] as const
}

export function usePostCmsBlogs202609PostsBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsBatchReadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']>[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['read']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.batch.read.post(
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

export function getPostCmsBlogs202609PostsBatchUpdateKey() {
  return ['cms', '/cms/blogs/2026-09/posts/batch/update', 'POST'] as const
}

export function usePostCmsBlogs202609PostsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['batch']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.batch.update.post(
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

export function getPostCmsBlogs202609PostsCloneKey() {
  return ['cms', '/cms/blogs/2026-09/posts/clone', 'POST'] as const
}

export function usePostCmsBlogs202609PostsClone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[0]
        options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[0]
            options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['clone']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.clone.post(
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

export function getGetCmsBlogs202609PostsCursorKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/cursor', keyArgs] as const
}

export function useGetCmsBlogs202609PostsCursor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsCursorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609PostsCursor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsCursorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.cursor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsBlogs202609PostsCursorQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/cursor/query', keyArgs] as const
}

export function useGetCmsBlogs202609PostsCursorQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsCursorQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.blogs['2026-09'].posts.cursor.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609PostsCursorQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsCursorQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['cursor']['query']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.blogs['2026-09'].posts.cursor.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsMultiLanguageAttachToLangGroupKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/attach-to-lang-group', 'POST'] as const
}

export function usePostCmsBlogs202609PostsMultiLanguageAttachToLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsMultiLanguageAttachToLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['attach-to-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
          'attach-to-lang-group'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsMultiLanguageCreateLanguageVariationKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/multi-language/create-language-variation',
    'POST',
  ] as const
}

export function usePostCmsBlogs202609PostsMultiLanguageCreateLanguageVariation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsMultiLanguageCreateLanguageVariationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['create-language-variation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
          'create-language-variation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsMultiLanguageDetachFromLangGroupKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/detach-from-lang-group', 'POST'] as const
}

export function usePostCmsBlogs202609PostsMultiLanguageDetachFromLangGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsMultiLanguageDetachFromLangGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['detach-from-lang-group']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
          'detach-from-lang-group'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/set-new-lang-primary', 'PUT'] as const
}

export function usePutCmsBlogs202609PostsMultiLanguageSetNewLangPrimary<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCmsBlogs202609PostsMultiLanguageSetNewLangPrimaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['set-new-lang-primary']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
          'set-new-lang-primary'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsMultiLanguageUpdateLanguagesKey() {
  return ['cms', '/cms/blogs/2026-09/posts/multi-language/update-languages', 'POST'] as const
}

export function usePostCmsBlogs202609PostsMultiLanguageUpdateLanguages<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
      >[0]
      options?: Parameters<
        (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsMultiLanguageUpdateLanguagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
        >[0]
        options?: Parameters<
          (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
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
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
            >[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['multi-language']['update-languages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts['multi-language'][
          'update-languages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsScheduleKey() {
  return ['cms', '/cms/blogs/2026-09/posts/schedule', 'POST'] as const
}

export function usePostCmsBlogs202609PostsSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[0]
      options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[0]
        options?: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']>[0]
            options?: Parameters<
              (typeof client.cms.blogs)['2026-09']['posts']['schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09'].posts.schedule.post(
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

export function getGetCmsBlogs202609PostsObjectIdKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}', params, keyArgs] as const
}

export function useGetCmsBlogs202609PostsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].posts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609PostsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].posts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCmsBlogs202609PostsObjectIdKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}', 'DELETE'] as const
}

export function useDeleteCmsBlogs202609PostsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCmsBlogs202609PostsObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']>[1]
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
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCmsBlogs202609PostsObjectIdKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}', 'PATCH'] as const
}

export function usePatchCmsBlogs202609PostsObjectId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsBlogs202609PostsObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsBlogs202609PostsObjectIdDraftKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
) {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft', params] as const
}

export function useGetCmsBlogs202609PostsObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609PostsObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdDraftKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchCmsBlogs202609PostsObjectIdDraftKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft', 'PATCH'] as const
}

export function usePatchCmsBlogs202609PostsObjectIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCmsBlogs202609PostsObjectIdDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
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
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .draft.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsObjectIdDraftPushLiveKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft/push-live', 'POST'] as const
}

export function usePostCmsBlogs202609PostsObjectIdDraftPushLive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsObjectIdDraftPushLiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['push-live']['post']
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
                (typeof client.cms.blogs)['2026-09']['posts']
              >['draft']['push-live']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.cms.blogs)['2026-09']['posts']
              >['draft']['push-live']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .draft['push-live'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsObjectIdDraftResetKey() {
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/draft/reset', 'POST'] as const
}

export function usePostCmsBlogs202609PostsObjectIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsObjectIdDraftResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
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
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['draft']['reset']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .draft.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsBlogs202609PostsObjectIdRevisionsKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/posts/{objectId}/revisions', params, keyArgs] as const
}

export function useGetCmsBlogs202609PostsObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609PostsObjectIdRevisions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdRevisionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .revisions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsBlogs202609PostsObjectIdRevisionsRevisionIdKey(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
) {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function useGetCmsBlogs202609PostsObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609PostsObjectIdRevisionsRevisionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609PostsObjectIdRevisionsRevisionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .revisions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function usePostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore']['post']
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
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .revisions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftKey() {
  return [
    'cms',
    '/cms/blogs/2026-09/posts/{objectId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function usePostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.cms.blogs)['2026-09']['posts']>[0],
  params2: Parameters<ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore-to-draft']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCmsBlogs202609PostsObjectIdRevisionsRevisionIdRestoreToDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
            >['restore-to-draft']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore-to-draft']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
          >['restore-to-draft']['post']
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
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['restore-to-draft']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.cms.blogs)['2026-09']['posts']>['revisions']
              >['restore-to-draft']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.cms.blogs['2026-09']
          .posts(params)
          .revisions(params2)
          ['restore-to-draft'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCmsBlogs202609TagsCursorKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags/cursor', keyArgs] as const
}

export function useGetCmsBlogs202609TagsCursor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609TagsCursorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609TagsCursor<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609TagsCursorKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.cms.blogs['2026-09'].tags.cursor.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCmsBlogs202609TagsCursorQueryKey(
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['cms', '/cms/blogs/2026-09/tags/cursor/query', keyArgs] as const
}

export function useGetCmsBlogs202609TagsCursorQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609TagsCursorQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.blogs['2026-09'].tags.cursor.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCmsBlogs202609TagsCursorQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCmsBlogs202609TagsCursorQueryKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.cms.blogs)['2026-09']['tags']['cursor']['query']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.cms.blogs['2026-09'].tags.cursor.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
