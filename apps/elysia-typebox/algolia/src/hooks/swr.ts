import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_1Key() {
  return ['1'] as const
}

export function getAccountCopyIndexKey() {
  return ['accountCopyIndex'] as const
}

export function getBrowseObjectsKey() {
  return ['browseObjects'] as const
}

export function getChunkedBatchKey() {
  return ['chunkedBatch'] as const
}

export function getDeleteObjectsKey() {
  return ['deleteObjects'] as const
}

export function getGenerateSecuredApiKeyKey() {
  return ['generateSecuredApiKey'] as const
}

export function getIndexExistsKey() {
  return ['indexExists'] as const
}

export function getPartialUpdateObjectsKey() {
  return ['partialUpdateObjects'] as const
}

export function getPartialUpdateObjectsWithTransformationKey() {
  return ['partialUpdateObjectsWithTransformation'] as const
}

export function getReplaceAllObjectsKey() {
  return ['replaceAllObjects'] as const
}

export function getReplaceAllObjectsWithTransformationKey() {
  return ['replaceAllObjectsWithTransformation'] as const
}

export function getSaveObjectsKey() {
  return ['saveObjects'] as const
}

export function getSaveObjectsWithTransformationKey() {
  return ['saveObjectsWithTransformation'] as const
}

export function getSetClientApiKeyKey() {
  return ['setClientApiKey'] as const
}

export function getWaitForApiKeyKey() {
  return ['waitForApiKey'] as const
}

export function getWaitForAppTaskKey() {
  return ['waitForAppTask'] as const
}

export function getWaitForTaskKey() {
  return ['waitForTask'] as const
}

export function getPathKey() {
  return ['{path}'] as const
}

export function getGetPathKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{path}', '/{path}', params, keyArgs] as const
}

export function useGetPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPathKey() {
  return ['{path}', '/{path}', 'PUT'] as const
}

export function usePutPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['put']>[0]
        options?: Parameters<ReturnType<typeof client>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['put']>[0]
        options?: Parameters<ReturnType<typeof client>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPathKey() {
  return ['{path}', '/{path}', 'POST'] as const
}

export function usePostPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['post']>[0]
        options?: Parameters<ReturnType<typeof client>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['post']>[0]
        options?: Parameters<ReturnType<typeof client>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['post']>[0]
            options?: Parameters<ReturnType<typeof client>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePathKey() {
  return ['{path}', '/{path}', 'DELETE'] as const
}

export function useDeletePath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['delete']>[0]
        options?: Parameters<ReturnType<typeof client>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['delete']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['delete']>[0]
        options?: Parameters<ReturnType<typeof client>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client>['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameQueryKey() {
  return ['1', '/1/indexes/{indexName}/query', 'POST'] as const
}

export function usePost1IndexesIndexNameQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes(params).query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesQueriesKey() {
  return ['1', '/1/indexes/*/queries', 'POST'] as const
}

export function usePost1IndexesQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[0]
      options?: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[0]
        options?: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[0]
            options?: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes['*'].queries.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameFacetsFacetNameQueryKey() {
  return ['1', '/1/indexes/{indexName}/facets/{facetName}/query', 'POST'] as const
}

export function usePost1IndexesIndexNameFacetsFacetNameQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['facets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameFacetsFacetNameQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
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
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .facets(params2)
          .query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameBrowseKey() {
  return ['1', '/1/indexes/{indexName}/browse', 'POST'] as const
}

export function usePost1IndexesIndexNameBrowse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameBrowseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes(params).browse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameKey() {
  return ['1', '/1/indexes/{indexName}', 'POST'] as const
}

export function usePost1IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete1IndexesIndexNameKey() {
  return ['1', '/1/indexes/{indexName}', 'DELETE'] as const
}

export function useDelete1IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete1IndexesIndexNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1IndexesIndexNameObjectIDKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes/{indexName}/{objectID}', params, params2, keyArgs] as const
}

export function useGet1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameObjectIDKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameObjectIDKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut1IndexesIndexNameObjectIDKey() {
  return ['1', '/1/indexes/{indexName}/{objectID}', 'PUT'] as const
}

export function usePut1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut1IndexesIndexNameObjectIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete1IndexesIndexNameObjectIDKey() {
  return ['1', '/1/indexes/{indexName}/{objectID}', 'DELETE'] as const
}

export function useDelete1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete1IndexesIndexNameObjectIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameDeleteByQueryKey() {
  return ['1', '/1/indexes/{indexName}/deleteByQuery', 'POST'] as const
}

export function usePost1IndexesIndexNameDeleteByQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameDeleteByQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']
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
              ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .deleteByQuery.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameClearKey() {
  return ['1', '/1/indexes/{indexName}/clear', 'POST'] as const
}

export function usePost1IndexesIndexNameClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes(params).clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameObjectIDPartialKey() {
  return ['1', '/1/indexes/{indexName}/{objectID}/partial', 'POST'] as const
}

export function usePost1IndexesIndexNameObjectIDPartial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameObjectIDPartialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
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
              ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)(params2)
          .partial.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameBatchKey() {
  return ['1', '/1/indexes/{indexName}/batch', 'POST'] as const
}

export function usePost1IndexesIndexNameBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes(params).batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesBatchKey() {
  return ['1', '/1/indexes/*/batch', 'POST'] as const
}

export function usePost1IndexesBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[0]
      options?: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[0]
        options?: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[0]
            options?: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes['*'].batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesObjectsKey() {
  return ['1', '/1/indexes/*/objects', 'POST'] as const
}

export function usePost1IndexesObjects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[0]
      options?: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[0]
        options?: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[0]
            options?: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].indexes['*'].objects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1IndexesIndexNameSettingsKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes/{indexName}/settings', params, keyArgs] as const
}

export function useGet1IndexesIndexNameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1IndexesIndexNameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameSettingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut1IndexesIndexNameSettingsKey() {
  return ['1', '/1/indexes/{indexName}/settings', 'PUT'] as const
}

export function usePut1IndexesIndexNameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut1IndexesIndexNameSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1IndexesIndexNameSynonymsObjectIDKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
) {
  return ['1', '/1/indexes/{indexName}/synonyms/{objectID}', params, params2] as const
}

export function useGet1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameSynonymsObjectIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1']
          .indexes(params)
          .synonyms(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameSynonymsObjectIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1']
          .indexes(params)
          .synonyms(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut1IndexesIndexNameSynonymsObjectIDKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/{objectID}', 'PUT'] as const
}

export function usePut1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut1IndexesIndexNameSynonymsObjectIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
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
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .synonyms(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete1IndexesIndexNameSynonymsObjectIDKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/{objectID}', 'DELETE'] as const
}

export function useDelete1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete1IndexesIndexNameSynonymsObjectIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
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
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .synonyms(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameSynonymsBatchKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/batch', 'POST'] as const
}

export function usePost1IndexesIndexNameSynonymsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameSynonymsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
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
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .synonyms.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameSynonymsClearKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/clear', 'POST'] as const
}

export function usePost1IndexesIndexNameSynonymsClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameSynonymsClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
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
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .synonyms.clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameSynonymsSearchKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/search', 'POST'] as const
}

export function usePost1IndexesIndexNameSynonymsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameSynonymsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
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
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .synonyms.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1KeysKey() {
  return ['1', '/1/keys'] as const
}

export function useGet1Keys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGet1KeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1Keys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['keys']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGet1KeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost1KeysKey() {
  return ['1', '/1/keys', 'POST'] as const
}

export function usePost1Keys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['keys']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['keys']['post']>[0]
      options?: Parameters<(typeof client)['1']['keys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1KeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client)['1']['keys']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['keys']['post']>[0]
        options?: Parameters<(typeof client)['1']['keys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['keys']['post']>[0]
            options?: Parameters<(typeof client)['1']['keys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].keys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1KeysKeyKey(params: Parameters<(typeof client)['1']['keys']>[0]) {
  return ['1', '/1/keys/{key}', params] as const
}

export function useGet1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1KeysKeyKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['keys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['keys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1KeysKeyKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].keys(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut1KeysKeyKey() {
  return ['1', '/1/keys/{key}', 'PUT'] as const
}

export function usePut1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut1KeysKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].keys(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete1KeysKeyKey() {
  return ['1', '/1/keys/{key}', 'DELETE'] as const
}

export function useDelete1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete1KeysKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].keys(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1KeysKeyRestoreKey() {
  return ['1', '/1/keys/{key}/restore', 'POST'] as const
}

export function usePost1KeysKeyRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['keys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1KeysKeyRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].keys(params).restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1IndexesIndexNameRulesObjectIDKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
) {
  return ['1', '/1/indexes/{indexName}/rules/{objectID}', params, params2] as const
}

export function useGet1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameRulesObjectIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params).rules(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameRulesObjectIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params).rules(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut1IndexesIndexNameRulesObjectIDKey() {
  return ['1', '/1/indexes/{indexName}/rules/{objectID}', 'PUT'] as const
}

export function usePut1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut1IndexesIndexNameRulesObjectIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']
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
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .rules(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDelete1IndexesIndexNameRulesObjectIDKey() {
  return ['1', '/1/indexes/{indexName}/rules/{objectID}', 'DELETE'] as const
}

export function useDelete1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete1IndexesIndexNameRulesObjectIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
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
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .rules(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameRulesBatchKey() {
  return ['1', '/1/indexes/{indexName}/rules/batch', 'POST'] as const
}

export function usePost1IndexesIndexNameRulesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameRulesBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']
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
              ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .rules.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameRulesClearKey() {
  return ['1', '/1/indexes/{indexName}/rules/clear', 'POST'] as const
}

export function usePost1IndexesIndexNameRulesClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameRulesClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']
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
              ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .rules.clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1IndexesIndexNameRulesSearchKey() {
  return ['1', '/1/indexes/{indexName}/rules/search', 'POST'] as const
}

export function usePost1IndexesIndexNameRulesSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameRulesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']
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
              ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .rules.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1DictionariesDictionaryNameBatchKey() {
  return ['1', '/1/dictionaries/{dictionaryName}/batch', 'POST'] as const
}

export function usePost1DictionariesDictionaryNameBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['dictionaries']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1DictionariesDictionaryNameBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .dictionaries(params)
          .batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1DictionariesDictionaryNameSearchKey() {
  return ['1', '/1/dictionaries/{dictionaryName}/search', 'POST'] as const
}

export function usePost1DictionariesDictionaryNameSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['dictionaries']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1DictionariesDictionaryNameSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['dictionaries']>['search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .dictionaries(params)
          .search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1DictionariesSettingsKey() {
  return ['1', '/1/dictionaries/*/settings'] as const
}

export function useGet1DictionariesSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1DictionariesSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].dictionaries['*'].settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1DictionariesSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1DictionariesSettingsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].dictionaries['*'].settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut1DictionariesSettingsKey() {
  return ['1', '/1/dictionaries/*/settings', 'PUT'] as const
}

export function usePut1DictionariesSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[0]
      options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut1DictionariesSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[0]
        options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[0]
            options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].dictionaries['*'].settings.put(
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

export function getGet1DictionariesLanguagesKey() {
  return ['1', '/1/dictionaries/*/languages'] as const
}

export function useGet1DictionariesLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['dictionaries']['*']['languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1DictionariesLanguagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].dictionaries['*'].languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1DictionariesLanguages<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['dictionaries']['*']['languages']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1DictionariesLanguagesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].dictionaries['*'].languages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet1ClustersMappingKey(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/clusters/mapping', keyArgs] as const
}

export function useGet1ClustersMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1ClustersMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost1ClustersMappingKey() {
  return ['1', '/1/clusters/mapping', 'POST'] as const
}

export function usePost1ClustersMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[0]
      options: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1ClustersMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[0]
        options: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[0]
            options: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].clusters.mapping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1ClustersMappingBatchKey() {
  return ['1', '/1/clusters/mapping/batch', 'POST'] as const
}

export function usePost1ClustersMappingBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[0]
      options: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1ClustersMappingBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[0]
        options: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[0]
            options: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].clusters.mapping.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1ClustersMappingTopKey() {
  return ['1', '/1/clusters/mapping/top'] as const
}

export function useGet1ClustersMappingTop<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['top']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingTopKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping.top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1ClustersMappingTop<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['top']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingTopKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping.top.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet1ClustersMappingUserIDKey(
  params: Parameters<(typeof client)['1']['clusters']['mapping']>[0],
) {
  return ['1', '/1/clusters/mapping/{userID}', params] as const
}

export function useGet1ClustersMappingUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['clusters']['mapping']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingUserIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1ClustersMappingUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['clusters']['mapping']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingUserIDKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDelete1ClustersMappingUserIDKey() {
  return ['1', '/1/clusters/mapping/{userID}', 'DELETE'] as const
}

export function useDelete1ClustersMappingUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['clusters']['mapping']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete1ClustersMappingUserIDKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].clusters
          .mapping(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1ClustersKey() {
  return ['1', '/1/clusters'] as const
}

export function useGet1Clusters<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1ClustersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1Clusters<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1ClustersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost1ClustersMappingSearchKey() {
  return ['1', '/1/clusters/mapping/search', 'POST'] as const
}

export function usePost1ClustersMappingSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[0]
      options?: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1ClustersMappingSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[0]
        options?: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[0]
            options?: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].clusters.mapping.search.post(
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

export function getGet1ClustersMappingPendingKey(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/clusters/mapping/pending', keyArgs] as const
}

export function useGet1ClustersMappingPending<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingPendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1ClustersMappingPending<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1ClustersMappingPendingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].clusters.mapping.pending.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet1SecuritySourcesKey() {
  return ['1', '/1/security/sources'] as const
}

export function useGet1SecuritySources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['security']['sources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1SecuritySourcesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].security.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1SecuritySources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['security']['sources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1SecuritySourcesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].security.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPut1SecuritySourcesKey() {
  return ['1', '/1/security/sources', 'PUT'] as const
}

export function usePut1SecuritySources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['security']['sources']['put']>[0]
      options?: Parameters<(typeof client)['1']['security']['sources']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPut1SecuritySourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['security']['sources']['put']>[0]
        options?: Parameters<(typeof client)['1']['security']['sources']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['security']['sources']['put']>[0]
            options?: Parameters<(typeof client)['1']['security']['sources']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].security.sources.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPost1SecuritySourcesAppendKey() {
  return ['1', '/1/security/sources/append', 'POST'] as const
}

export function usePost1SecuritySourcesAppend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[0]
      options?: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1SecuritySourcesAppendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[0]
        options?: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[0]
            options?: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].security.sources.append.post(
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

export function getDelete1SecuritySourcesSourceKey() {
  return ['1', '/1/security/sources/{source}', 'DELETE'] as const
}

export function useDelete1SecuritySourcesSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['security']['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDelete1SecuritySourcesSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['security']['sources']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1'].security
          .sources(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1LogsKey(options?: Parameters<(typeof client)['1']['logs']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/logs', keyArgs] as const
}

export function useGet1Logs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['logs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1LogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1Logs<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['logs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1LogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet1TaskTaskIDKey(params: Parameters<(typeof client)['1']['task']>[0]) {
  return ['1', '/1/task/{taskID}', params] as const
}

export function useGet1TaskTaskID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1TaskTaskIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1TaskTaskID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['1']['task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGet1TaskTaskIDKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].task(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet1IndexesIndexNameTaskTaskIDKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0],
) {
  return ['1', '/1/indexes/{indexName}/task/{taskID}', params, params2] as const
}

export function useGet1IndexesIndexNameTaskTaskID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameTaskTaskIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params).task(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1IndexesIndexNameTaskTaskID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesIndexNameTaskTaskIDKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes(params).task(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost1IndexesIndexNameOperationKey() {
  return ['1', '/1/indexes/{indexName}/operation', 'POST'] as const
}

export function usePost1IndexesIndexNameOperation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost1IndexesIndexNameOperationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[0]
        options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['operation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['1']
          .indexes(params)
          .operation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGet1IndexesKey(options?: Parameters<(typeof client)['1']['indexes']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes', keyArgs] as const
}

export function useGet1Indexes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['indexes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet1Indexes<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['1']['indexes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet1IndexesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['1'].indexes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWaitForApiKeyKey(options: Parameters<typeof client.waitForApiKey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForApiKey', '/waitForApiKey', keyArgs] as const
}

export function useGetWaitForApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.waitForApiKey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.waitForApiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitForApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitForApiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWaitForApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.waitForApiKey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.waitForApiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitForApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitForApiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWaitForTaskKey(options: Parameters<typeof client.waitForTask.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForTask', '/waitForTask', keyArgs] as const
}

export function useGetWaitForTask<
  TError = Exclude<Awaited<ReturnType<typeof client.waitForTask.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.waitForTask.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitForTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitForTask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWaitForTask<
  TError = Exclude<Awaited<ReturnType<typeof client.waitForTask.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.waitForTask.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitForTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitForTask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetWaitForAppTaskKey(options: Parameters<typeof client.waitForAppTask.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForAppTask', '/waitForAppTask', keyArgs] as const
}

export function useGetWaitForAppTask<
  TError = Exclude<Awaited<ReturnType<typeof client.waitForAppTask.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.waitForAppTask.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitForAppTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitForAppTask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWaitForAppTask<
  TError = Exclude<Awaited<ReturnType<typeof client.waitForAppTask.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.waitForAppTask.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWaitForAppTaskKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.waitForAppTask.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBrowseObjectsKey(options: Parameters<typeof client.browseObjects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browseObjects', '/browseObjects', keyArgs] as const
}

export function useGetBrowseObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.browseObjects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.browseObjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowseObjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browseObjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBrowseObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.browseObjects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.browseObjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBrowseObjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.browseObjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetGenerateSecuredApiKeyKey(
  options: Parameters<typeof client.generateSecuredApiKey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['generateSecuredApiKey', '/generateSecuredApiKey', keyArgs] as const
}

export function useGetGenerateSecuredApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.generateSecuredApiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenerateSecuredApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.generateSecuredApiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetGenerateSecuredApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.generateSecuredApiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetGenerateSecuredApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.generateSecuredApiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAccountCopyIndexKey(
  options: Parameters<typeof client.accountCopyIndex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountCopyIndex', '/accountCopyIndex', keyArgs] as const
}

export function useGetAccountCopyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.accountCopyIndex.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accountCopyIndex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCopyIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accountCopyIndex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAccountCopyIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.accountCopyIndex.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.accountCopyIndex.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAccountCopyIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.accountCopyIndex.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReplaceAllObjectsKey(
  options: Parameters<typeof client.replaceAllObjects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['replaceAllObjects', '/replaceAllObjects', keyArgs] as const
}

export function useGetReplaceAllObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.replaceAllObjects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.replaceAllObjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.replaceAllObjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplaceAllObjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.replaceAllObjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replaceAllObjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReplaceAllObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.replaceAllObjects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.replaceAllObjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.replaceAllObjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplaceAllObjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.replaceAllObjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replaceAllObjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetReplaceAllObjectsWithTransformationKey(
  options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'replaceAllObjectsWithTransformation',
    '/replaceAllObjectsWithTransformation',
    keyArgs,
  ] as const
}

export function useGetReplaceAllObjectsWithTransformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplaceAllObjectsWithTransformationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replaceAllObjectsWithTransformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetReplaceAllObjectsWithTransformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetReplaceAllObjectsWithTransformationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.replaceAllObjectsWithTransformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetChunkedBatchKey(options: Parameters<typeof client.chunkedBatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chunkedBatch', '/chunkedBatch', keyArgs] as const
}

export function useGetChunkedBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.chunkedBatch.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.chunkedBatch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChunkedBatchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chunkedBatch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChunkedBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.chunkedBatch.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.chunkedBatch.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChunkedBatchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.chunkedBatch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSaveObjectsKey(options: Parameters<typeof client.saveObjects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveObjects', '/saveObjects', keyArgs] as const
}

export function useGetSaveObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.saveObjects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.saveObjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSaveObjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saveObjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSaveObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.saveObjects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.saveObjects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSaveObjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saveObjects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSaveObjectsWithTransformationKey(
  options: Parameters<typeof client.saveObjectsWithTransformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveObjectsWithTransformation', '/saveObjectsWithTransformation', keyArgs] as const
}

export function useGetSaveObjectsWithTransformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.saveObjectsWithTransformation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSaveObjectsWithTransformationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saveObjectsWithTransformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSaveObjectsWithTransformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.saveObjectsWithTransformation.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSaveObjectsWithTransformationKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.saveObjectsWithTransformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDeleteObjectsKey() {
  return ['deleteObjects', '/deleteObjects', 'POST'] as const
}

export function usePostDeleteObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteObjects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.deleteObjects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.deleteObjects.post>[0]
      options: Parameters<typeof client.deleteObjects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDeleteObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.deleteObjects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.deleteObjects.post>[0]
        options: Parameters<typeof client.deleteObjects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.deleteObjects.post>[0]
            options: Parameters<typeof client.deleteObjects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.deleteObjects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPartialUpdateObjectsKey() {
  return ['partialUpdateObjects', '/partialUpdateObjects', 'POST'] as const
}

export function usePostPartialUpdateObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.partialUpdateObjects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.partialUpdateObjects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.partialUpdateObjects.post>[0]
      options: Parameters<typeof client.partialUpdateObjects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartialUpdateObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partialUpdateObjects.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.partialUpdateObjects.post>[0]
        options: Parameters<typeof client.partialUpdateObjects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.partialUpdateObjects.post>[0]
            options: Parameters<typeof client.partialUpdateObjects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.partialUpdateObjects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPartialUpdateObjectsWithTransformationKey() {
  return [
    'partialUpdateObjectsWithTransformation',
    '/partialUpdateObjectsWithTransformation',
    'POST',
  ] as const
}

export function usePostPartialUpdateObjectsWithTransformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[0]
      options: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPartialUpdateObjectsWithTransformationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[0]
        options: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[0]
            options: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.partialUpdateObjectsWithTransformation.post(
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

export function getGetIndexExistsKey(options: Parameters<typeof client.indexExists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexExists', '/indexExists', keyArgs] as const
}

export function useGetIndexExists<
  TError = Exclude<Awaited<ReturnType<typeof client.indexExists.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.indexExists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexExistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexExists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexExists<
  TError = Exclude<Awaited<ReturnType<typeof client.indexExists.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.indexExists.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexExistsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.indexExists.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSetClientApiKeyKey(
  options: Parameters<typeof client.setClientApiKey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setClientApiKey', '/setClientApiKey', keyArgs] as const
}

export function useGetSetClientApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.setClientApiKey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.setClientApiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetClientApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setClientApiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSetClientApiKey<
  TError = Exclude<Awaited<ReturnType<typeof client.setClientApiKey.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.setClientApiKey.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSetClientApiKeyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.setClientApiKey.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
