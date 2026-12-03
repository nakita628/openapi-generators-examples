import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getArticlesKey() {
  return ['articles'] as const
}

export function getCategoriesKey() {
  return ['categories'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getFileKey() {
  return ['file'] as const
}

export function getInstitutionKey() {
  return ['institution'] as const
}

export function getInstitutionsKey() {
  return ['institutions'] as const
}

export function getItemTypesKey() {
  return ['item_types'] as const
}

export function getLicensesKey() {
  return ['licenses'] as const
}

export function getProjectsKey() {
  return ['projects'] as const
}

export function getGetAccountKey() {
  return ['account', '/account'] as const
}

export function useGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountArticlesKey(
  options?: Parameters<typeof client.account.articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/articles', keyArgs] as const
}

export function useGetAccountArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountArticlesKey() {
  return ['account', '/account/articles', 'POST'] as const
}

export function usePostAccountArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.articles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.articles.post>[0]
      options?: Parameters<typeof client.account.articles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.articles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.articles.post>[0]
        options?: Parameters<typeof client.account.articles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.articles.post>[0]
            options?: Parameters<typeof client.account.articles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.articles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesExportKey(
  options?: Parameters<typeof client.account.articles.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/articles/export', keyArgs] as const
}

export function useGetAccountArticlesExport<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.articles.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.articles.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.articles.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesExport<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.articles.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.articles.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesExportKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.articles.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountArticlesExportKey() {
  return ['account', '/account/articles/export', 'POST'] as const
}

export function usePostAccountArticlesExport<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.export.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.articles.export.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.account.articles.export.post>[0]
      options?: Parameters<typeof client.account.articles.export.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.articles.export.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.account.articles.export.post>[0]
        options?: Parameters<typeof client.account.articles.export.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.account.articles.export.post>[0]
            options?: Parameters<typeof client.account.articles.export.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.articles.export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountArticlesSearchKey() {
  return ['account', '/account/articles/search', 'POST'] as const
}

export function usePostAccountArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.articles.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.articles.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.articles.search.post>[0]
      options?: Parameters<typeof client.account.articles.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.articles.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.articles.search.post>[0]
        options?: Parameters<typeof client.account.articles.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.articles.search.post>[0]
            options?: Parameters<typeof client.account.articles.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.articles.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}', params] as const
}

export function useGetAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdKey() {
  return ['account', '/account/articles/{article_id}', 'PUT'] as const
}

export function usePutAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.articles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountArticlesArticleIdKey() {
  return ['account', '/account/articles/{article_id}', 'DELETE'] as const
}

export function useDeleteAccountArticlesArticleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountArticlesArticleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.articles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.articles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdAuthorsKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/authors', params] as const
}

export function useGetAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['authors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdAuthorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['authors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdAuthorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdAuthorsKey() {
  return ['account', '/account/articles/{article_id}/authors', 'PUT'] as const
}

export function usePutAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdAuthorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['authors']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .authors.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdAuthorsKey() {
  return ['account', '/account/articles/{article_id}/authors', 'POST'] as const
}

export function usePostAccountArticlesArticleIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdAuthorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['authors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['authors']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .authors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountArticlesArticleIdAuthorsAuthorIdKey() {
  return ['account', '/account/articles/{article_id}/authors/{author_id}', 'DELETE'] as const
}

export function useDeleteAccountArticlesArticleIdAuthorsAuthorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['authors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountArticlesArticleIdAuthorsAuthorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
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
              ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.articles>['authors']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .authors(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdCategoriesKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/categories', params] as const
}

export function useGetAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdCategoriesKey() {
  return ['account', '/account/articles/{article_id}/categories', 'PUT'] as const
}

export function usePutAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['categories']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .categories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdCategoriesKey() {
  return ['account', '/account/articles/{article_id}/categories', 'POST'] as const
}

export function usePostAccountArticlesArticleIdCategories<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['categories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['categories']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['categories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountArticlesArticleIdCategoriesCategoryIdKey() {
  return ['account', '/account/articles/{article_id}/categories/{category_id}', 'DELETE'] as const
}

export function useDeleteAccountArticlesArticleIdCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['categories']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountArticlesArticleIdCategoriesCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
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
              ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.articles>['categories']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .categories(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdConfidentialityKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/confidentiality', params] as const
}

export function useGetAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdConfidentialityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .articles(params)
          .confidentiality.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdConfidentialityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .articles(params)
          .confidentiality.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdConfidentialityKey() {
  return ['account', '/account/articles/{article_id}/confidentiality', 'PUT'] as const
}

export function usePutAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.articles>['confidentiality']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdConfidentialityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['confidentiality']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.articles>['confidentiality']['put']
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
              ReturnType<typeof client.account.articles>['confidentiality']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['confidentiality']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .confidentiality.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountArticlesArticleIdConfidentialityKey() {
  return ['account', '/account/articles/{article_id}/confidentiality', 'DELETE'] as const
}

export function useDeleteAccountArticlesArticleIdConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.account.articles>['confidentiality']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.articles>['confidentiality']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountArticlesArticleIdConfidentialityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.articles>['confidentiality']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.account.articles>['confidentiality']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.articles>['confidentiality']['delete']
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
              ReturnType<typeof client.account.articles>['confidentiality']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['confidentiality']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .confidentiality.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdEmbargoKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/embargo', params] as const
}

export function useGetAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdEmbargoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).embargo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdEmbargoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).embargo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdEmbargoKey() {
  return ['account', '/account/articles/{article_id}/embargo', 'PUT'] as const
}

export function usePutAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdEmbargoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .embargo.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountArticlesArticleIdEmbargoKey() {
  return ['account', '/account/articles/{article_id}/embargo', 'DELETE'] as const
}

export function useDeleteAccountArticlesArticleIdEmbargo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountArticlesArticleIdEmbargoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['embargo']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['embargo']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .embargo.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdFilesKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/files', params] as const
}

export function useGetAccountArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.articles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdFilesKey() {
  return ['account', '/account/articles/{article_id}/files', 'POST'] as const
}

export function usePostAccountArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['files']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['files']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdFilesFileIdKey(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
) {
  return ['account', '/account/articles/{article_id}/files/{file_id}', params, params2] as const
}

export function useGetAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .articles(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .articles(params)
          .files(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdFilesFileIdKey() {
  return ['account', '/account/articles/{article_id}/files/{file_id}', 'POST'] as const
}

export function usePostAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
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
              ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.articles>['files']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .files(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountArticlesArticleIdFilesFileIdKey() {
  return ['account', '/account/articles/{article_id}/files/{file_id}', 'DELETE'] as const
}

export function useDeleteAccountArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountArticlesArticleIdFilesFileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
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
              ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.articles>['files']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .files(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountArticlesArticleIdPrivateLinksKey(
  params: Parameters<typeof client.account.articles>[0],
) {
  return ['account', '/account/articles/{article_id}/private_links', params] as const
}

export function useGetAccountArticlesArticleIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdPrivateLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .articles(params)
          .private_links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountArticlesArticleIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountArticlesArticleIdPrivateLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .articles(params)
          .private_links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdPrivateLinksKey() {
  return ['account', '/account/articles/{article_id}/private_links', 'POST'] as const
}

export function usePostAccountArticlesArticleIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdPrivateLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['private_links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['private_links']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['private_links']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .private_links.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdPrivateLinksLinkIdKey() {
  return ['account', '/account/articles/{article_id}/private_links/{link_id}', 'PUT'] as const
}

export function usePutAccountArticlesArticleIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdPrivateLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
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
              ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.articles>['private_links']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .private_links(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountArticlesArticleIdPrivateLinksLinkIdKey() {
  return ['account', '/account/articles/{article_id}/private_links/{link_id}', 'DELETE'] as const
}

export function useDeleteAccountArticlesArticleIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['private_links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountArticlesArticleIdPrivateLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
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
              ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.articles>['private_links']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .private_links(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdPublishKey() {
  return ['account', '/account/articles/{article_id}/publish', 'POST'] as const
}

export function usePostAccountArticlesArticleIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdReserveDoiKey() {
  return ['account', '/account/articles/{article_id}/reserve_doi', 'POST'] as const
}

export function usePostAccountArticlesArticleIdReserveDoi<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdReserveDoiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_doi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.articles>['reserve_doi']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['reserve_doi']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .reserve_doi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdReserveHandleKey() {
  return ['account', '/account/articles/{article_id}/reserve_handle', 'POST'] as const
}

export function usePostAccountArticlesArticleIdReserveHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['reserve_handle']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.articles>['reserve_handle']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdReserveHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['reserve_handle']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.articles>['reserve_handle']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.articles>['reserve_handle']['post']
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
              ReturnType<typeof client.account.articles>['reserve_handle']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.articles>['reserve_handle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .reserve_handle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountArticlesArticleIdResourceKey() {
  return ['account', '/account/articles/{article_id}/resource', 'POST'] as const
}

export function usePostAccountArticlesArticleIdResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountArticlesArticleIdResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.articles>['resource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.articles>['resource']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .resource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdVersionsVersionIdIndexKey() {
  return ['account', '/account/articles/{article_id}/versions/{version_id}/', 'PUT'] as const
}

export function usePutAccountArticlesArticleIdVersionsVersionIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdVersionsVersionIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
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
              ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.articles>['versions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .versions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountArticlesArticleIdVersionsVersionIdUpdateThumbKey() {
  return [
    'account',
    '/account/articles/{article_id}/versions/{version_id}/update_thumb',
    'PUT',
  ] as const
}

export function usePutAccountArticlesArticleIdVersionsVersionIdUpdateThumb<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.articles>[0],
  params2: Parameters<ReturnType<typeof client.account.articles>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.account.articles>['versions']
            >['update_thumb']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountArticlesArticleIdVersionsVersionIdUpdateThumbKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.account.articles>['versions']
            >['update_thumb']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.articles>['versions']>['update_thumb']['put']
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
                ReturnType<typeof client.account.articles>['versions']
              >['update_thumb']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.account.articles>['versions']
              >['update_thumb']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .articles(params)
          .versions(params2)
          .update_thumb.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountAuthorsSearchKey() {
  return ['account', '/account/authors/search', 'POST'] as const
}

export function usePostAccountAuthorsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.authors.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.authors.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.authors.search.post>[0]
      options?: Parameters<typeof client.account.authors.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountAuthorsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.authors.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.authors.search.post>[0]
        options?: Parameters<typeof client.account.authors.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.authors.search.post>[0]
            options?: Parameters<typeof client.account.authors.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.authors.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountAuthorsAuthorIdKey(
  params: Parameters<typeof client.account.authors>[0],
) {
  return ['account', '/account/authors/{author_id}', params] as const
}

export function useGetAccountAuthorsAuthorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.authors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.authors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountAuthorsAuthorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.authors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountAuthorsAuthorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.authors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.authors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountAuthorsAuthorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.authors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.authors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountCategoriesKey() {
  return ['account', '/account/categories'] as const
}

export function useGetAccountCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.account.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountCategoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.account.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountCategoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountCollectionsKey(
  options?: Parameters<typeof client.account.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/collections', keyArgs] as const
}

export function useGetAccountCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountCollectionsKey() {
  return ['account', '/account/collections', 'POST'] as const
}

export function usePostAccountCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.account.collections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.collections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.collections.post>[0]
      options?: Parameters<typeof client.account.collections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.collections.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.collections.post>[0]
        options?: Parameters<typeof client.account.collections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.collections.post>[0]
            options?: Parameters<typeof client.account.collections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.collections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsSearchKey() {
  return ['account', '/account/collections/search', 'POST'] as const
}

export function usePostAccountCollectionsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.collections.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.collections.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.collections.search.post>[0]
      options?: Parameters<typeof client.account.collections.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.collections.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.collections.search.post>[0]
        options?: Parameters<typeof client.account.collections.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.collections.search.post>[0]
            options?: Parameters<typeof client.account.collections.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.collections.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountCollectionsCollectionIdKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}', params] as const
}

export function useGetAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountCollectionsCollectionIdKey() {
  return ['account', '/account/collections/{collection_id}', 'PUT'] as const
}

export function usePutAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountCollectionsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.collections>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.collections(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountCollectionsCollectionIdKey() {
  return ['account', '/account/collections/{collection_id}', 'DELETE'] as const
}

export function useDeleteAccountCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountCollectionsCollectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.collections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.collections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountCollectionsCollectionIdArticlesKey(
  params: Parameters<typeof client.account.collections>[0],
  options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/collections/{collection_id}/articles', params, keyArgs] as const
}

export function useGetAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountCollectionsCollectionIdArticlesKey() {
  return ['account', '/account/collections/{collection_id}/articles', 'PUT'] as const
}

export function usePutAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountCollectionsCollectionIdArticlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['articles']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['articles']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .articles.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdArticlesKey() {
  return ['account', '/account/collections/{collection_id}/articles', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdArticlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['articles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['articles']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['articles']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .articles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountCollectionsCollectionIdArticlesArticleIdKey() {
  return [
    'account',
    '/account/collections/{collection_id}/articles/{article_id}',
    'DELETE',
  ] as const
}

export function useDeleteAccountCollectionsCollectionIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['articles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountCollectionsCollectionIdArticlesArticleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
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
              ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.collections>['articles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .articles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountCollectionsCollectionIdAuthorsKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}/authors', params] as const
}

export function useGetAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['authors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdAuthorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections(params).authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['authors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdAuthorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.collections(params).authors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountCollectionsCollectionIdAuthorsKey() {
  return ['account', '/account/collections/{collection_id}/authors', 'PUT'] as const
}

export function usePutAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountCollectionsCollectionIdAuthorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.collections>['authors']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .authors.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdAuthorsKey() {
  return ['account', '/account/collections/{collection_id}/authors', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdAuthors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdAuthorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['authors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['authors']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['authors']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .authors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountCollectionsCollectionIdAuthorsAuthorIdKey() {
  return ['account', '/account/collections/{collection_id}/authors/{author_id}', 'DELETE'] as const
}

export function useDeleteAccountCollectionsCollectionIdAuthorsAuthorId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['authors']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountCollectionsCollectionIdAuthorsAuthorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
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
              ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.collections>['authors']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .authors(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountCollectionsCollectionIdCategoriesKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}/categories', params] as const
}

export function useGetAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .collections(params)
          .categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['categories']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdCategoriesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .collections(params)
          .categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountCollectionsCollectionIdCategoriesKey() {
  return ['account', '/account/collections/{collection_id}/categories', 'PUT'] as const
}

export function usePutAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountCollectionsCollectionIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['categories']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['categories']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .categories.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdCategoriesKey() {
  return ['account', '/account/collections/{collection_id}/categories', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdCategories<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['categories']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['categories']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['categories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountCollectionsCollectionIdCategoriesCategoryIdKey() {
  return [
    'account',
    '/account/collections/{collection_id}/categories/{category_id}',
    'DELETE',
  ] as const
}

export function useDeleteAccountCollectionsCollectionIdCategoriesCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['categories']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountCollectionsCollectionIdCategoriesCategoryIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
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
              ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.collections>['categories']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .categories(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountCollectionsCollectionIdPrivateLinksKey(
  params: Parameters<typeof client.account.collections>[0],
) {
  return ['account', '/account/collections/{collection_id}/private_links', params] as const
}

export function useGetAccountCollectionsCollectionIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['private_links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdPrivateLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .collections(params)
          .private_links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCollectionsCollectionIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.collections>['private_links']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCollectionsCollectionIdPrivateLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .collections(params)
          .private_links.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdPrivateLinksKey() {
  return ['account', '/account/collections/{collection_id}/private_links', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdPrivateLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['private_links']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.collections>['private_links']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdPrivateLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['private_links']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['private_links']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.collections>['private_links']['post']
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
              ReturnType<typeof client.account.collections>['private_links']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['private_links']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .private_links.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutAccountCollectionsCollectionIdPrivateLinksLinkIdKey() {
  return ['account', '/account/collections/{collection_id}/private_links/{link_id}', 'PUT'] as const
}

export function usePutAccountCollectionsCollectionIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountCollectionsCollectionIdPrivateLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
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
              ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.collections>['private_links']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .private_links(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountCollectionsCollectionIdPrivateLinksLinkIdKey() {
  return [
    'account',
    '/account/collections/{collection_id}/private_links/{link_id}',
    'DELETE',
  ] as const
}

export function useDeleteAccountCollectionsCollectionIdPrivateLinksLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  params2: Parameters<ReturnType<typeof client.account.collections>['private_links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountCollectionsCollectionIdPrivateLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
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
              ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.collections>['private_links']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .private_links(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdPublishKey() {
  return ['account', '/account/collections/{collection_id}/publish', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.collections>['publish']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['publish']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdReserveDoiKey() {
  return ['account', '/account/collections/{collection_id}/reserve_doi', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdReserveDoi<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.collections>['reserve_doi']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.collections>['reserve_doi']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdReserveDoiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['reserve_doi']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.collections>['reserve_doi']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.account.collections>['reserve_doi']['post']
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
              ReturnType<typeof client.account.collections>['reserve_doi']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['reserve_doi']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .reserve_doi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdReserveHandleKey() {
  return ['account', '/account/collections/{collection_id}/reserve_handle', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdReserveHandle<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.account.collections>['reserve_handle']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.collections>['reserve_handle']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdReserveHandleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.collections>['reserve_handle']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.account.collections>['reserve_handle']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.collections>['reserve_handle']['post']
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
              ReturnType<typeof client.account.collections>['reserve_handle']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['reserve_handle']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .reserve_handle.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountCollectionsCollectionIdResourceKey() {
  return ['account', '/account/collections/{collection_id}/resource', 'POST'] as const
}

export function usePostAccountCollectionsCollectionIdResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.collections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountCollectionsCollectionIdResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.collections>['resource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.collections>['resource']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.collections>['resource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .collections(params)
          .resource.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountFundingSearchKey() {
  return ['account', '/account/funding/search', 'POST'] as const
}

export function usePostAccountFundingSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.funding.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.funding.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.funding.search.post>[0]
      options?: Parameters<typeof client.account.funding.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountFundingSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.funding.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.funding.search.post>[0]
        options?: Parameters<typeof client.account.funding.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.funding.search.post>[0]
            options?: Parameters<typeof client.account.funding.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.funding.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountInstitutionKey() {
  return ['account', '/account/institution'] as const
}

export function useGetAccountInstitution<
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.institution.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountInstitutionKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.institution.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitution<
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.institution.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountInstitutionKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.institution.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionAccountsKey(
  options?: Parameters<typeof client.account.institution.accounts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/accounts', keyArgs] as const
}

export function useGetAccountInstitutionAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.accounts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionAccountsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.accounts.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountInstitutionAccountsKey() {
  return ['account', '/account/institution/accounts', 'POST'] as const
}

export function usePostAccountInstitutionAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.institution.accounts.post>[0]
      options?: Parameters<typeof client.account.institution.accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountInstitutionAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.institution.accounts.post>[0]
        options?: Parameters<typeof client.account.institution.accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.institution.accounts.post>[0]
            options?: Parameters<typeof client.account.institution.accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.institution.accounts.post(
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

export function getPostAccountInstitutionAccountsSearchKey() {
  return ['account', '/account/institution/accounts/search', 'POST'] as const
}

export function usePostAccountInstitutionAccountsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.institution.accounts.search.post>[0]
      options?: Parameters<typeof client.account.institution.accounts.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountInstitutionAccountsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.accounts.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.institution.accounts.search.post>[0]
        options?: Parameters<typeof client.account.institution.accounts.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.institution.accounts.search.post>[0]
            options?: Parameters<typeof client.account.institution.accounts.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.institution.accounts.search.post(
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

export function getPutAccountInstitutionAccountsAccountIdKey() {
  return ['account', '/account/institution/accounts/{account_id}', 'PUT'] as const
}

export function usePutAccountInstitutionAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.accounts>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountInstitutionAccountsAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.accounts>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.institution.accounts>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.institution
          .accounts(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountInstitutionArticlesKey(
  options?: Parameters<typeof client.account.institution.articles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/articles', keyArgs] as const
}

export function useGetAccountInstitutionArticles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.articles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.articles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionArticles<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.articles.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.articles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.articles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionCustomFieldsKey(
  options?: Parameters<typeof client.account.institution.custom_fields.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/custom_fields', keyArgs] as const
}

export function useGetAccountInstitutionCustomFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.custom_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionCustomFieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionCustomFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.custom_fields.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionCustomFieldsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.custom_fields.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.custom_fields.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountInstitutionCustomFieldsCustomFieldIdItemsUploadKey() {
  return [
    'account',
    '/account/institution/custom_fields/{custom_field_id}/items/upload',
    'POST',
  ] as const
}

export function usePostAccountInstitutionCustomFieldsCustomFieldIdItemsUpload<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.custom_fields>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountInstitutionCustomFieldsCustomFieldIdItemsUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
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
              ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.institution.custom_fields>['items']['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account.institution
          .custom_fields(params)
          .items.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountInstitutionEmbargoOptionsKey() {
  return ['account', '/account/institution/embargo_options'] as const
}

export function useGetAccountInstitutionEmbargoOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.embargo_options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionEmbargoOptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.embargo_options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionEmbargoOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.embargo_options.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionEmbargoOptionsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.embargo_options.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.embargo_options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionGroupsKey() {
  return ['account', '/account/institution/groups'] as const
}

export function useGetAccountInstitutionGroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionGroupsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionGroups<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.groups.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.groups.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionGroupsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionGroupsGroupIdEmbargoOptionsKey(
  params: Parameters<typeof client.account.institution.groups>[0],
) {
  return ['account', '/account/institution/groups/{group_id}/embargo_options', params] as const
}

export function useGetAccountInstitutionGroupsGroupIdEmbargoOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionGroupsGroupIdEmbargoOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution
          .groups(params)
          .embargo_options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionGroupsGroupIdEmbargoOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.account.institution.groups>['embargo_options']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionGroupsGroupIdEmbargoOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.groups>['embargo_options']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution
          .groups(params)
          .embargo_options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionReviewCurationIdKey(
  params: Parameters<typeof client.account.institution.review>[0],
) {
  return ['account', '/account/institution/review/{curation_id}', params] as const
}

export function useGetAccountInstitutionReviewCurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.review>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionReviewCurationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.review(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionReviewCurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.review>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionReviewCurationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.review>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.review(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionReviewCurationIdCommentsKey(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/review/{curation_id}/comments', params, keyArgs] as const
}

export function useGetAccountInstitutionReviewCurationIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionReviewCurationIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution
          .review(params)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionReviewCurationIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.review>['comments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionReviewCurationIdCommentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.review>['comments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution
          .review(params)
          .comments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountInstitutionReviewCurationIdCommentsKey() {
  return ['account', '/account/institution/review/{curation_id}/comments', 'POST'] as const
}

export function usePostAccountInstitutionReviewCurationIdComments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.review>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.account.institution.review>['comments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.institution.review>['comments']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountInstitutionReviewCurationIdCommentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.account.institution.review>['comments']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.account.institution.review>['comments']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.account.institution.review>['comments']['post']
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
              ReturnType<typeof client.account.institution.review>['comments']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.account.institution.review>['comments']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account.institution
          .review(params)
          .comments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountInstitutionReviewsKey(
  options?: Parameters<typeof client.account.institution.reviews.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/institution/reviews', keyArgs] as const
}

export function useGetAccountInstitutionReviews<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.reviews.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionReviewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionReviews<
  TError = Exclude<
    Awaited<ReturnType<typeof client.account.institution.reviews.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.reviews.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionReviewsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.reviews.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.reviews.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionRolesKey() {
  return ['account', '/account/institution/roles'] as const
}

export function useGetAccountInstitutionRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.roles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.account.institution.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.institution.roles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.institution.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionRolesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.account.institution.roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountInstitutionRolesAccountIdKey(
  params: Parameters<typeof client.account.institution.roles>[0],
) {
  return ['account', '/account/institution/roles/{account_id}', params] as const
}

export function useGetAccountInstitutionRolesAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionRolesAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionRolesAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionRolesAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountInstitutionRolesAccountIdKey() {
  return ['account', '/account/institution/roles/{account_id}', 'POST'] as const
}

export function usePostAccountInstitutionRolesAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountInstitutionRolesAccountIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.roles>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.institution.roles>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.institution
          .roles(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountInstitutionRolesAccountIdGroupIdRoleIdKey() {
  return [
    'account',
    '/account/institution/roles/{account_id}/{group_id}/{role_id}',
    'DELETE',
  ] as const
}

export function useDeleteAccountInstitutionRolesAccountIdGroupIdRoleId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.roles>[0],
  params2: Parameters<ReturnType<typeof client.account.institution.roles>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.account.institution.roles>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountInstitutionRolesAccountIdGroupIdRoleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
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
              ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.account.institution.roles>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account.institution
          .roles(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountInstitutionUsersAccountIdKey(
  params: Parameters<typeof client.account.institution.users>[0],
) {
  return ['account', '/account/institution/users/{account_id}', params] as const
}

export function useGetAccountInstitutionUsersAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionUsersAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountInstitutionUsersAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.institution.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.institution.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountInstitutionUsersAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.institution.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.institution.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountLicensesKey() {
  return ['account', '/account/licenses'] as const
}

export function useGetAccountLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.account.licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountLicensesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.account.licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAccountLicensesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountProjectsKey(
  options?: Parameters<typeof client.account.projects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/projects', keyArgs] as const
}

export function useGetAccountProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.account.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.account.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountProjectsKey() {
  return ['account', '/account/projects', 'POST'] as const
}

export function usePostAccountProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.account.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.projects.post>[0]
      options?: Parameters<typeof client.account.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.account.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.projects.post>[0]
        options?: Parameters<typeof client.account.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.projects.post>[0]
            options?: Parameters<typeof client.account.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountProjectsSearchKey() {
  return ['account', '/account/projects/search', 'POST'] as const
}

export function usePostAccountProjectsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.account.projects.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.account.projects.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.account.projects.search.post>[0]
      options?: Parameters<typeof client.account.projects.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountProjectsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.account.projects.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.account.projects.search.post>[0]
        options?: Parameters<typeof client.account.projects.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.account.projects.search.post>[0]
            options?: Parameters<typeof client.account.projects.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.projects.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdKey(
  params: Parameters<typeof client.account.projects>[0],
) {
  return ['account', '/account/projects/{project_id}', params] as const
}

export function useGetAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountProjectsProjectIdKey() {
  return ['account', '/account/projects/{project_id}', 'PUT'] as const
}

export function usePutAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['put']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.account.projects>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.projects(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountProjectsProjectIdKey() {
  return ['account', '/account/projects/{project_id}', 'DELETE'] as const
}

export function useDeleteAccountProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountProjectsProjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.account.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdArticlesKey(
  params: Parameters<typeof client.account.projects>[0],
) {
  return ['account', '/account/projects/{project_id}/articles', params] as const
}

export function useGetAccountProjectsProjectIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountProjectsProjectIdArticlesKey() {
  return ['account', '/account/projects/{project_id}/articles', 'POST'] as const
}

export function usePostAccountProjectsProjectIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountProjectsProjectIdArticlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['articles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.projects>['articles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .articles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdArticlesArticleIdKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}',
    params,
    params2,
  ] as const
}

export function useGetAccountProjectsProjectIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesArticleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .articles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesArticleIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .articles(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAccountProjectsProjectIdArticlesArticleIdKey() {
  return ['account', '/account/projects/{project_id}/articles/{article_id}', 'DELETE'] as const
}

export function useDeleteAccountProjectsProjectIdArticlesArticleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountProjectsProjectIdArticlesArticleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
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
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .articles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdArticlesArticleIdFilesKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}/files',
    params,
    params2,
  ] as const
}

export function useGetAccountProjectsProjectIdArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesArticleIdFilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .articles(params2)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectIdArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesArticleIdFilesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .articles(params2)
          .files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdArticlesArticleIdFilesFileIdKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
) {
  return [
    'account',
    '/account/projects/{project_id}/articles/{article_id}/files/{file_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetAccountProjectsProjectIdArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesArticleIdFilesFileIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .articles(params2)
          .files(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectIdArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['articles']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdArticlesArticleIdFilesFileIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.account.projects>['articles']>['files']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .articles(params2)
          .files(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdCollaboratorsKey(
  params: Parameters<typeof client.account.projects>[0],
) {
  return ['account', '/account/projects/{project_id}/collaborators', params] as const
}

export function useGetAccountProjectsProjectIdCollaborators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdCollaboratorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectIdCollaborators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdCollaboratorsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .collaborators.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountProjectsProjectIdCollaboratorsKey() {
  return ['account', '/account/projects/{project_id}/collaborators', 'POST'] as const
}

export function usePostAccountProjectsProjectIdCollaborators<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountProjectsProjectIdCollaboratorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['collaborators']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.projects>['collaborators']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.account.projects>['collaborators']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .collaborators.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountProjectsProjectIdCollaboratorsUserIdKey() {
  return ['account', '/account/projects/{project_id}/collaborators/{user_id}', 'DELETE'] as const
}

export function useDeleteAccountProjectsProjectIdCollaboratorsUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['collaborators']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountProjectsProjectIdCollaboratorsUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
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
              ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.projects>['collaborators']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .collaborators(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountProjectsProjectIdLeaveKey() {
  return ['account', '/account/projects/{project_id}/leave', 'POST'] as const
}

export function usePostAccountProjectsProjectIdLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountProjectsProjectIdLeaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['leave']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.projects>['leave']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .leave.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdNotesKey(
  params: Parameters<typeof client.account.projects>[0],
  options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['account', '/account/projects/{project_id}/notes', params, keyArgs] as const
}

export function useGetAccountProjectsProjectIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.account.projects>['notes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdNotesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account.projects(params).notes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAccountProjectsProjectIdNotesKey() {
  return ['account', '/account/projects/{project_id}/notes', 'POST'] as const
}

export function usePostAccountProjectsProjectIdNotes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountProjectsProjectIdNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['notes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.projects>['notes']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAccountProjectsProjectIdNotesNoteIdKey(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
) {
  return ['account', '/account/projects/{project_id}/notes/{note_id}', params, params2] as const
}

export function useGetAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdNotesNoteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .notes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountProjectsProjectIdNotesNoteIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.account
          .projects(params)
          .notes(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAccountProjectsProjectIdNotesNoteIdKey() {
  return ['account', '/account/projects/{project_id}/notes/{note_id}', 'PUT'] as const
}

export function usePutAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAccountProjectsProjectIdNotesNoteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']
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
              ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.projects>['notes']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .notes(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAccountProjectsProjectIdNotesNoteIdKey() {
  return ['account', '/account/projects/{project_id}/notes/{note_id}', 'DELETE'] as const
}

export function useDeleteAccountProjectsProjectIdNotesNoteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  params2: Parameters<ReturnType<typeof client.account.projects>['notes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAccountProjectsProjectIdNotesNoteIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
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
              ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.account.projects>['notes']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .notes(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAccountProjectsProjectIdPublishKey() {
  return ['account', '/account/projects/{project_id}/publish', 'POST'] as const
}

export function usePostAccountProjectsProjectIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.account.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAccountProjectsProjectIdPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.account.projects>['publish']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[0]
        options?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.account.projects>['publish']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.account
          .projects(params)
          .publish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetArticlesKey(options?: Parameters<typeof client.articles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['articles', '/articles', keyArgs] as const
}

export function useGetArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticles<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.articles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.articles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostArticlesSearchKey() {
  return ['articles', '/articles/search', 'POST'] as const
}

export function usePostArticlesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.articles.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.articles.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.articles.search.post>[0]
      options?: Parameters<typeof client.articles.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostArticlesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.articles.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.articles.search.post>[0]
        options?: Parameters<typeof client.articles.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.articles.search.post>[0]
            options?: Parameters<typeof client.articles.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.articles.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetArticlesArticleIdKey(params: Parameters<typeof client.articles>[0]) {
  return ['articles', '/articles/{article_id}', params] as const
}

export function useGetArticlesArticleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticlesArticleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.articles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArticlesArticleIdFilesKey(params: Parameters<typeof client.articles>[0]) {
  return ['articles', '/articles/{article_id}/files', params] as const
}

export function useGetArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.articles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticlesArticleIdFiles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.articles>['files']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdFilesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArticlesArticleIdFilesFileIdKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['files']>[0],
) {
  return ['articles', '/articles/{article_id}/files/{file_id}', params, params2] as const
}

export function useGetArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).files(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticlesArticleIdFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['files']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdFilesFileIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['files']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).files(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArticlesArticleIdVersionsKey(params: Parameters<typeof client.articles>[0]) {
  return ['articles', '/articles/{article_id}/versions', params] as const
}

export function useGetArticlesArticleIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticlesArticleIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.articles>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.articles>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArticlesArticleIdVersionsVNumberKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
) {
  return ['articles', '/articles/{article_id}/versions/{v_number}', params, params2] as const
}

export function useGetArticlesArticleIdVersionsVNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsVNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticlesArticleIdVersionsVNumber<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsVNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.articles(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArticlesArticleIdVersionsVNumberConfidentialityKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
) {
  return [
    'articles',
    '/articles/{article_id}/versions/{v_number}/confidentiality',
    params,
    params2,
  ] as const
}

export function useGetArticlesArticleIdVersionsVNumberConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsVNumberConfidentialityKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .articles(params)
          .versions(params2)
          .confidentiality.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticlesArticleIdVersionsVNumberConfidentiality<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsVNumberConfidentialityKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.articles>['versions']>['confidentiality']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .articles(params)
          .versions(params2)
          .confidentiality.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetArticlesArticleIdVersionsVNumberEmbargoKey(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
) {
  return [
    'articles',
    '/articles/{article_id}/versions/{v_number}/embargo',
    params,
    params2,
  ] as const
}

export function useGetArticlesArticleIdVersionsVNumberEmbargo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsVNumberEmbargoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .articles(params)
          .versions(params2)
          .embargo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetArticlesArticleIdVersionsVNumberEmbargo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.articles>[0],
  params2: Parameters<ReturnType<typeof client.articles>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetArticlesArticleIdVersionsVNumberEmbargoKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.articles>['versions']>['embargo']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .articles(params)
          .versions(params2)
          .embargo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCategoriesKey() {
  return ['categories', '/categories'] as const
}

export function useGetCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCategoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetCategoriesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.categories.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionsKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function useGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.collections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCollectionsSearchKey() {
  return ['collections', '/collections/search', 'POST'] as const
}

export function usePostCollectionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.collections.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.collections.search.post>[0]
      options?: Parameters<typeof client.collections.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCollectionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.collections.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.collections.search.post>[0]
        options?: Parameters<typeof client.collections.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.collections.search.post>[0]
            options?: Parameters<typeof client.collections.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.collections.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCollectionsCollectionIdKey(params: Parameters<typeof client.collections>[0]) {
  return ['collections', '/collections/{collection_id}', params] as const
}

export function useGetCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionsCollectionIdArticlesKey(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collection_id}/articles', params, keyArgs] as const
}

export function useGetCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollectionIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdArticlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionsCollectionIdVersionsKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_id}/versions', params] as const
}

export function useGetCollectionsCollectionIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollectionIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.collections>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.collections>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.collections(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetCollectionsCollectionIdVersionsVersionIdKey(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['versions']>[0],
) {
  return [
    'collections',
    '/collections/{collection_id}/versions/{version_id}',
    params,
    params2,
  ] as const
}

export function useGetCollectionsCollectionIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdVersionsVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .collections(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCollectionsCollectionIdVersionsVersionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  params2: Parameters<ReturnType<typeof client.collections>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCollectionsCollectionIdVersionsVersionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .collections(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFileDownloadFileIdKey(params: Parameters<typeof client.file.download>[0]) {
  return ['file', '/file/download/{file_id}', params] as const
}

export function useGetFileDownloadFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file.download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileDownloadFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file.download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFileDownloadFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.file.download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.file.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFileDownloadFileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.file.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.file.download(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInstitutionHrfeedUploadKey() {
  return ['institution', '/institution/hrfeed/upload', 'POST'] as const
}

export function usePostInstitutionHrfeedUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.institution.hrfeed.upload.post>[0]
      options?: Parameters<typeof client.institution.hrfeed.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInstitutionHrfeedUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.institution.hrfeed.upload.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.institution.hrfeed.upload.post>[0]
        options?: Parameters<typeof client.institution.hrfeed.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.institution.hrfeed.upload.post>[0]
            options?: Parameters<typeof client.institution.hrfeed.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.institution.hrfeed.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInstitutionsInstitutionStringIdArticlesFilterByKey(
  params: Parameters<typeof client.institutions>[0],
  options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'institutions',
    '/institutions/{institution_string_id}/articles/filter-by',
    params,
    keyArgs,
  ] as const
}

export function useGetInstitutionsInstitutionStringIdArticlesFilterBy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstitutionsInstitutionStringIdArticlesFilterByKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .institutions(params)
          .articles['filter-by'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInstitutionsInstitutionStringIdArticlesFilterBy<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.institutions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInstitutionsInstitutionStringIdArticlesFilterByKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.institutions>['articles']['filter-by']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .institutions(params)
          .articles['filter-by'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetItemTypesKey(options?: Parameters<typeof client.item_types.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['item_types', '/item_types', keyArgs] as const
}

export function useGetItemTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.item_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.item_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.item_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetItemTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.item_types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.item_types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetItemTypesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.item_types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.item_types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLicensesKey() {
  return ['licenses', '/licenses'] as const
}

export function useGetLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLicensesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.licenses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.licenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLicensesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.licenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.licenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsKey(options?: Parameters<typeof client.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['projects', '/projects', keyArgs] as const
}

export function useGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostProjectsSearchKey() {
  return ['projects', '/projects/search', 'POST'] as const
}

export function usePostProjectsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.projects.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.projects.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.projects.search.post>[0]
      options?: Parameters<typeof client.projects.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostProjectsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.projects.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.projects.search.post>[0]
        options?: Parameters<typeof client.projects.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.projects.search.post>[0]
            options?: Parameters<typeof client.projects.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.projects.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProjectsProjectIdKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_id}', params] as const
}

export function useGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetProjectsProjectIdArticlesKey(params: Parameters<typeof client.projects>[0]) {
  return ['projects', '/projects/{project_id}/articles', params] as const
}

export function useGetProjectsProjectIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdArticlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProjectsProjectIdArticles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.projects>['articles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProjectsProjectIdArticlesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.projects>['articles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.projects(params).articles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
