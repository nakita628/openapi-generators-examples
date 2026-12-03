import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV3Key() {
  return ['v3'] as const
}

export function getGetV3BlogsByurlKey(options: Parameters<typeof client.v3.blogs.byurl.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/byurl', keyArgs] as const
}

export function useGetV3BlogsByurl<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v3.blogs.byurl.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsByurlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs.byurl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsByurl<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v3.blogs.byurl.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsByurlKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v3.blogs.byurl.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs.byurl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}', params, keyArgs] as const
}

export function useGetV3BlogsBlogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdCommentsKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/comments', params, keyArgs] as const
}

export function useGetV3BlogsBlogIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['comments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPagesKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pages', params, keyArgs] as const
}

export function useGetV3BlogsBlogIdPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPagesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).pages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPagesKey() {
  return ['v3', '/v3/blogs/{blogId}/pages', 'POST'] as const
}

export function usePostV3BlogsBlogIdPages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.blogs>['pages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.blogs(params).pages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPagesPageIdKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', params, params2, keyArgs] as const
}

export function useGetV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPagesPageIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).pages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPagesPageIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).pages(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV3BlogsBlogIdPagesPageIdKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', 'PUT'] as const
}

export function usePutV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV3BlogsBlogIdPagesPageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .pages(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV3BlogsBlogIdPagesPageIdKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', 'DELETE'] as const
}

export function useDeleteV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3BlogsBlogIdPagesPageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .pages(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3BlogsBlogIdPagesPageIdKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}', 'PATCH'] as const
}

export function usePatchV3BlogsBlogIdPagesPageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3BlogsBlogIdPagesPageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .pages(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPagesPageIdPublishKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}/publish', 'POST'] as const
}

export function usePostV3BlogsBlogIdPagesPageIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPagesPageIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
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
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['publish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .pages(params2)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPagesPageIdRevertKey() {
  return ['v3', '/v3/blogs/{blogId}/pages/{pageId}/revert', 'POST'] as const
}

export function usePostV3BlogsBlogIdPagesPageIdRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['pages']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPagesPageIdRevertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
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
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['pages']>['revert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .pages(params2)
          .revert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPageviewsKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/pageviews', params, keyArgs] as const
}

export function useGetV3BlogsBlogIdPageviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPageviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).pageviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPageviews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['pageviews']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPageviewsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['pageviews']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).pageviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPostsKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts', params, keyArgs] as const
}

export function useGetV3BlogsBlogIdPosts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPosts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPostsKey() {
  return ['v3', '/v3/blogs/{blogId}/posts', 'POST'] as const
}

export function usePostV3BlogsBlogIdPosts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPostsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v3.blogs>['posts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3.blogs(params).posts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPostsBypathKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/bypath', params, keyArgs] as const
}

export function useGetV3BlogsBlogIdPostsBypath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsBypathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts.bypath.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPostsBypath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsBypathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['bypath']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts.bypath.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPostsSearchKey(
  params: Parameters<typeof client.v3.blogs>[0],
  options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/search', params, keyArgs] as const
}

export function useGetV3BlogsBlogIdPostsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPostsSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsSearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.blogs>['posts']['search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPostsPostIdKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', params, params2, keyArgs] as const
}

export function useGetV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsPostIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsPostIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.blogs(params).posts(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV3BlogsBlogIdPostsPostIdKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', 'PUT'] as const
}

export function usePutV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV3BlogsBlogIdPostsPostIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV3BlogsBlogIdPostsPostIdKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', 'DELETE'] as const
}

export function useDeleteV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3BlogsBlogIdPostsPostIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV3BlogsBlogIdPostsPostIdKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}', 'PATCH'] as const
}

export function usePatchV3BlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV3BlogsBlogIdPostsPostIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPostsPostIdCommentsKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments', params, params2, keyArgs] as const
}

export function useGetV3BlogsBlogIdPostsPostIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsPostIdCommentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPostsPostIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsPostIdCommentsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3BlogsBlogIdPostsPostIdCommentsCommentIdKey(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV3BlogsBlogIdPostsPostIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsPostIdCommentsCommentIdKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3BlogsBlogIdPostsPostIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3BlogsBlogIdPostsPostIdCommentsCommentIdKey(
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
            ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV3BlogsBlogIdPostsPostIdCommentsCommentIdKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}', 'DELETE'] as const
}

export function useDeleteV3BlogsBlogIdPostsPostIdCommentsCommentId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV3BlogsBlogIdPostsPostIdCommentsCommentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>['delete']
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
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/approve', 'POST'] as const
}

export function usePostV3BlogsBlogIdPostsPostIdCommentsCommentIdApprove<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['approve']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['approve']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['approve']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['approve']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['approve']['post']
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
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['approve']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['approve']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments(params3)
          .approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentKey() {
  return [
    'v3',
    '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/removecontent',
    'POST',
  ] as const
}

export function usePostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontent<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['removecontent']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['removecontent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['removecontent']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['removecontent']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdRemovecontentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['removecontent']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['removecontent']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['removecontent']['post']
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
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['removecontent']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['removecontent']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments(params3)
          .removecontent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/comments/{commentId}/spam', 'POST'] as const
}

export function usePostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpam<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
        >['spam']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['spam']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['spam']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['spam']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPostsPostIdCommentsCommentIdSpamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
            >['spam']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['spam']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
          >['spam']['post']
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
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['spam']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['comments']
              >['spam']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .comments(params3)
          .spam.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPostsPostIdPublishKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/publish', 'POST'] as const
}

export function usePostV3BlogsBlogIdPostsPostIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPostsPostIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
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
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['publish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV3BlogsBlogIdPostsPostIdRevertKey() {
  return ['v3', '/v3/blogs/{blogId}/posts/{postId}/revert', 'POST'] as const
}

export function usePostV3BlogsBlogIdPostsPostIdRevert<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.blogs>[0],
  params2: Parameters<ReturnType<typeof client.v3.blogs>['posts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV3BlogsBlogIdPostsPostIdRevertKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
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
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v3.blogs>['posts']>['revert']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v3
          .blogs(params)
          .posts(params2)
          .revert.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV3UsersUserIdKey(params: Parameters<typeof client.v3.users>[0]) {
  return ['v3', '/v3/users/{userId}', params] as const
}

export function useGetV3UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3UsersUserIdBlogsKey(
  params: Parameters<typeof client.v3.users>[0],
  options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/users/{userId}/blogs', params, keyArgs] as const
}

export function useGetV3UsersUserIdBlogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.users(params).blogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3UsersUserIdBlogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v3.users>['blogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v3.users>['blogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.users(params).blogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3UsersUserIdBlogsBlogIdKey(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/users/{userId}/blogs/{blogId}', params, params2, keyArgs] as const
}

export function useGetV3UsersUserIdBlogsBlogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsBlogIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.users(params).blogs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3UsersUserIdBlogsBlogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsBlogIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3.users(params).blogs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3UsersUserIdBlogsBlogIdPostsKey(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/users/{userId}/blogs/{blogId}/posts', params, params2, keyArgs] as const
}

export function useGetV3UsersUserIdBlogsBlogIdPosts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsBlogIdPostsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .users(params)
          .blogs(params2)
          .posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3UsersUserIdBlogsBlogIdPosts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsBlogIdPostsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .users(params)
          .blogs(params2)
          .posts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV3UsersUserIdBlogsBlogIdPostsPostIdKey(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v3',
    '/v3/users/{userId}/blogs/{blogId}/posts/{postId}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV3UsersUserIdBlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsBlogIdPostsPostIdKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .users(params)
          .blogs(params2)
          .posts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV3UsersUserIdBlogsBlogIdPostsPostId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v3.users>[0],
  params2: Parameters<ReturnType<typeof client.v3.users>['blogs']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV3UsersUserIdBlogsBlogIdPostsPostIdKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v3.users>['blogs']>['posts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v3
          .users(params)
          .blogs(params2)
          .posts(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
