import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getPathQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{path}', '/{path}', params, keyArgs] as const
}

export function getPathQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPathQueryKey>
  >({
    queryKey: getPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPath<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPathQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPathQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutPathMutationKey() {
  return ['{path}', '/{path}', 'PUT'] as const
}

export function getPutPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['put']>[0]
      options?: Parameters<ReturnType<typeof client>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPathMutationKey() {
  return ['{path}', '/{path}', 'POST'] as const
}

export function getPostPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['post']>[0]
      options?: Parameters<ReturnType<typeof client>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['post']>[0]
            options?: Parameters<ReturnType<typeof client>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePathMutationKey() {
  return ['{path}', '/{path}', 'DELETE'] as const
}

export function getDeletePathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePathMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameQueryMutationKey() {
  return ['1', '/1/indexes/{indexName}/query', 'POST'] as const
}

export function getPost1IndexesIndexNameQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['query']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameQueryMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesQueriesMutationKey() {
  return ['1', '/1/indexes/*/queries', 'POST'] as const
}

export function getPost1IndexesQueriesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[0]
      options?: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes['*'].queries.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[0]
            options?: Parameters<(typeof client)['1']['indexes']['*']['queries']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesQueriesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameFacetsFacetNameQueryMutationKey() {
  return ['1', '/1/indexes/{indexName}/facets/{facetName}/query', 'POST'] as const
}

export function getPost1IndexesIndexNameFacetsFacetNameQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['facets']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameFacetsFacetNameQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1']
        .indexes(params)
        .facets(params2)
        .query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameFacetsFacetNameQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['facets']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameFacetsFacetNameQueryMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameBrowseMutationKey() {
  return ['1', '/1/indexes/{indexName}/browse', 'POST'] as const
}

export function getPost1IndexesIndexNameBrowseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameBrowseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).browse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameBrowse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameBrowseMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameMutationKey() {
  return ['1', '/1/indexes/{indexName}', 'POST'] as const
}

export function getPost1IndexesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete1IndexesIndexNameMutationKey() {
  return ['1', '/1/indexes/{indexName}', 'DELETE'] as const
}

export function getDelete1IndexesIndexNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete1IndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete1IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete1IndexesIndexNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1IndexesIndexNameObjectIDQueryKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes/{indexName}/{objectID}', params, params2, keyArgs] as const
}

export function get1IndexesIndexNameObjectIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1IndexesIndexNameObjectIDQueryKey>
  >({
    queryKey: get1IndexesIndexNameObjectIDQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1']
        .indexes(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1IndexesIndexNameObjectID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1IndexesIndexNameObjectIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get1IndexesIndexNameObjectIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPut1IndexesIndexNameObjectIDMutationKey() {
  return ['1', '/1/indexes/{indexName}/{objectID}', 'PUT'] as const
}

export function getPut1IndexesIndexNameObjectIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut1IndexesIndexNameObjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params)(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut1IndexesIndexNameObjectIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete1IndexesIndexNameObjectIDMutationKey() {
  return ['1', '/1/indexes/{indexName}/{objectID}', 'DELETE'] as const
}

export function getDelete1IndexesIndexNameObjectIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete1IndexesIndexNameObjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete1IndexesIndexNameObjectIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameDeleteByQueryMutationKey() {
  return ['1', '/1/indexes/{indexName}/deleteByQuery', 'POST'] as const
}

export function getPost1IndexesIndexNameDeleteByQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameDeleteByQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).deleteByQuery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameDeleteByQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameDeleteByQueryMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameClearMutationKey() {
  return ['1', '/1/indexes/{indexName}/clear', 'POST'] as const
}

export function getPost1IndexesIndexNameClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameClearMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameObjectIDPartialMutationKey() {
  return ['1', '/1/indexes/{indexName}/{objectID}/partial', 'POST'] as const
}

export function getPost1IndexesIndexNameObjectIDPartialMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameObjectIDPartialMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params)(params2).partial.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameObjectIDPartial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameObjectIDPartialMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameBatchMutationKey() {
  return ['1', '/1/indexes/{indexName}/batch', 'POST'] as const
}

export function getPost1IndexesIndexNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameBatchMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesBatchMutationKey() {
  return ['1', '/1/indexes/*/batch', 'POST'] as const
}

export function getPost1IndexesBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[0]
      options?: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes['*'].batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[0]
            options?: Parameters<(typeof client)['1']['indexes']['*']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesObjectsMutationKey() {
  return ['1', '/1/indexes/*/objects', 'POST'] as const
}

export function getPost1IndexesObjectsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[0]
      options?: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes['*'].objects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesObjects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[0]
            options?: Parameters<(typeof client)['1']['indexes']['*']['objects']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1IndexesIndexNameSettingsQueryKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes/{indexName}/settings', params, keyArgs] as const
}

export function get1IndexesIndexNameSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1IndexesIndexNameSettingsQueryKey>
  >({
    queryKey: get1IndexesIndexNameSettingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1']
        .indexes(params)
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1IndexesIndexNameSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1IndexesIndexNameSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get1IndexesIndexNameSettingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPut1IndexesIndexNameSettingsMutationKey() {
  return ['1', '/1/indexes/{indexName}/settings', 'PUT'] as const
}

export function getPut1IndexesIndexNameSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut1IndexesIndexNameSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut1IndexesIndexNameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut1IndexesIndexNameSettingsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1IndexesIndexNameSynonymsObjectIDQueryKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
) {
  return ['1', '/1/indexes/{indexName}/synonyms/{objectID}', params, params2] as const
}

export function get1IndexesIndexNameSynonymsObjectIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1IndexesIndexNameSynonymsObjectIDQueryKey>
  >({
    queryKey: get1IndexesIndexNameSynonymsObjectIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1']
        .indexes(params)
        .synonyms(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1IndexesIndexNameSynonymsObjectID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1IndexesIndexNameSynonymsObjectIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get1IndexesIndexNameSynonymsObjectIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPut1IndexesIndexNameSynonymsObjectIDMutationKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/{objectID}', 'PUT'] as const
}

export function getPut1IndexesIndexNameSynonymsObjectIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut1IndexesIndexNameSynonymsObjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).synonyms(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut1IndexesIndexNameSynonymsObjectIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete1IndexesIndexNameSynonymsObjectIDMutationKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/{objectID}', 'DELETE'] as const
}

export function getDelete1IndexesIndexNameSynonymsObjectIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete1IndexesIndexNameSynonymsObjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1']
        .indexes(params)
        .synonyms(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete1IndexesIndexNameSynonymsObjectIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameSynonymsBatchMutationKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/batch', 'POST'] as const
}

export function getPost1IndexesIndexNameSynonymsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameSynonymsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).synonyms.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameSynonymsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameSynonymsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameSynonymsClearMutationKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/clear', 'POST'] as const
}

export function getPost1IndexesIndexNameSynonymsClearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameSynonymsClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).synonyms.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameSynonymsClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameSynonymsClearMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameSynonymsSearchMutationKey() {
  return ['1', '/1/indexes/{indexName}/synonyms/search', 'POST'] as const
}

export function getPost1IndexesIndexNameSynonymsSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameSynonymsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).synonyms.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameSynonymsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameSynonymsSearchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1KeysQueryKey() {
  return ['1', '/1/keys'] as const
}

export function get1KeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['1']['keys']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get1KeysQueryKey>
  >({
    queryKey: get1KeysQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1Keys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1KeysQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['keys']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1KeysQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPost1KeysMutationKey() {
  return ['1', '/1/keys', 'POST'] as const
}

export function getPost1KeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['1']['keys']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['keys']['post']>[0]
      options?: Parameters<(typeof client)['1']['keys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1KeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1Keys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['keys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['keys']['post']>[0]
            options?: Parameters<(typeof client)['1']['keys']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1KeysMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1KeysKeyQueryKey(params: Parameters<(typeof client)['1']['keys']>[0]) {
  return ['1', '/1/keys/{key}', params] as const
}

export function get1KeysKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['keys']>[0],
  options?: Parameters<ReturnType<(typeof client)['1']['keys']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1KeysKeyQueryKey>
  >({
    queryKey: get1KeysKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1']
        .keys(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1KeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['keys']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1KeysKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['keys']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1KeysKeyQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPut1KeysKeyMutationKey() {
  return ['1', '/1/keys/{key}', 'PUT'] as const
}

export function getPut1KeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut1KeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].keys(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['keys']>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut1KeysKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete1KeysKeyMutationKey() {
  return ['1', '/1/keys/{key}', 'DELETE'] as const
}

export function getDelete1KeysKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete1KeysKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].keys(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['keys']>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete1KeysKeyMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1KeysKeyRestoreMutationKey() {
  return ['1', '/1/keys/{key}/restore', 'POST'] as const
}

export function getPost1KeysKeyRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['keys']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1KeysKeyRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].keys(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1KeysKeyRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['keys']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['1']['keys']>['restore']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1KeysKeyRestoreMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1IndexesIndexNameRulesObjectIDQueryKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
) {
  return ['1', '/1/indexes/{indexName}/rules/{objectID}', params, params2] as const
}

export function get1IndexesIndexNameRulesObjectIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1IndexesIndexNameRulesObjectIDQueryKey>
  >({
    queryKey: get1IndexesIndexNameRulesObjectIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1']
        .indexes(params)
        .rules(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1IndexesIndexNameRulesObjectID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1IndexesIndexNameRulesObjectIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get1IndexesIndexNameRulesObjectIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPut1IndexesIndexNameRulesObjectIDMutationKey() {
  return ['1', '/1/indexes/{indexName}/rules/{objectID}', 'PUT'] as const
}

export function getPut1IndexesIndexNameRulesObjectIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut1IndexesIndexNameRulesObjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).rules(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut1IndexesIndexNameRulesObjectIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete1IndexesIndexNameRulesObjectIDMutationKey() {
  return ['1', '/1/indexes/{indexName}/rules/{objectID}', 'DELETE'] as const
}

export function getDelete1IndexesIndexNameRulesObjectIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete1IndexesIndexNameRulesObjectIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).rules(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete1IndexesIndexNameRulesObjectIDMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameRulesBatchMutationKey() {
  return ['1', '/1/indexes/{indexName}/rules/batch', 'POST'] as const
}

export function getPost1IndexesIndexNameRulesBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameRulesBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).rules.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameRulesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameRulesBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameRulesClearMutationKey() {
  return ['1', '/1/indexes/{indexName}/rules/clear', 'POST'] as const
}

export function getPost1IndexesIndexNameRulesClearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameRulesClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).rules.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameRulesClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameRulesClearMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameRulesSearchMutationKey() {
  return ['1', '/1/indexes/{indexName}/rules/search', 'POST'] as const
}

export function getPost1IndexesIndexNameRulesSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameRulesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).rules.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameRulesSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameRulesSearchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1DictionariesDictionaryNameBatchMutationKey() {
  return ['1', '/1/dictionaries/{dictionaryName}/batch', 'POST'] as const
}

export function getPost1DictionariesDictionaryNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['dictionaries']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1DictionariesDictionaryNameBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].dictionaries(params).batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1DictionariesDictionaryNameBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['dictionaries']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1DictionariesDictionaryNameBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1DictionariesDictionaryNameSearchMutationKey() {
  return ['1', '/1/dictionaries/{dictionaryName}/search', 'POST'] as const
}

export function getPost1DictionariesDictionaryNameSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['dictionaries']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1DictionariesDictionaryNameSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].dictionaries(params).search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1DictionariesDictionaryNameSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['dictionaries']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['dictionaries']>['search']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1DictionariesDictionaryNameSearchMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1DictionariesSettingsQueryKey() {
  return ['1', '/1/dictionaries/*/settings'] as const
}

export function get1DictionariesSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1DictionariesSettingsQueryKey>
  >({
    queryKey: get1DictionariesSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].dictionaries['*'].settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1DictionariesSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1DictionariesSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1DictionariesSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPut1DictionariesSettingsMutationKey() {
  return ['1', '/1/dictionaries/*/settings', 'PUT'] as const
}

export function getPut1DictionariesSettingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[0]
      options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut1DictionariesSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].dictionaries['*'].settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut1DictionariesSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[0]
            options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut1DictionariesSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1DictionariesLanguagesQueryKey() {
  return ['1', '/1/dictionaries/*/languages'] as const
}

export function get1DictionariesLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['1']['dictionaries']['*']['languages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1DictionariesLanguagesQueryKey>
  >({
    queryKey: get1DictionariesLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].dictionaries['*'].languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1DictionariesLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1DictionariesLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['dictionaries']['*']['languages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1DictionariesLanguagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function get1ClustersMappingQueryKey(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/clusters/mapping', keyArgs] as const
}

export function get1ClustersMappingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1ClustersMappingQueryKey>
  >({
    queryKey: get1ClustersMappingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].clusters.mapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1ClustersMapping<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1ClustersMappingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1ClustersMappingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPost1ClustersMappingMutationKey() {
  return ['1', '/1/clusters/mapping', 'POST'] as const
}

export function getPost1ClustersMappingMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[0]
      options: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1ClustersMappingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].clusters.mapping.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1ClustersMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[0]
            options: Parameters<(typeof client)['1']['clusters']['mapping']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1ClustersMappingMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1ClustersMappingBatchMutationKey() {
  return ['1', '/1/clusters/mapping/batch', 'POST'] as const
}

export function getPost1ClustersMappingBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[0]
      options: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1ClustersMappingBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].clusters.mapping.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1ClustersMappingBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[0]
            options: Parameters<(typeof client)['1']['clusters']['mapping']['batch']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1ClustersMappingBatchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1ClustersMappingTopQueryKey() {
  return ['1', '/1/clusters/mapping/top'] as const
}

export function get1ClustersMappingTopQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['1']['clusters']['mapping']['top']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1ClustersMappingTopQueryKey>
  >({
    queryKey: get1ClustersMappingTopQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].clusters.mapping.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1ClustersMappingTop<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1ClustersMappingTopQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['mapping']['top']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1ClustersMappingTopQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function get1ClustersMappingUserIDQueryKey(
  params: Parameters<(typeof client)['1']['clusters']['mapping']>[0],
) {
  return ['1', '/1/clusters/mapping/{userID}', params] as const
}

export function get1ClustersMappingUserIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['clusters']['mapping']>[0],
  options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1ClustersMappingUserIDQueryKey>
  >({
    queryKey: get1ClustersMappingUserIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].clusters
        .mapping(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1ClustersMappingUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['clusters']['mapping']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1ClustersMappingUserIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get1ClustersMappingUserIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDelete1ClustersMappingUserIDMutationKey() {
  return ['1', '/1/clusters/mapping/{userID}', 'DELETE'] as const
}

export function getDelete1ClustersMappingUserIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['clusters']['mapping']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete1ClustersMappingUserIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].clusters.mapping(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete1ClustersMappingUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['clusters']['mapping']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete1ClustersMappingUserIDMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1ClustersQueryKey() {
  return ['1', '/1/clusters'] as const
}

export function get1ClustersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['1']['clusters']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get1ClustersQueryKey>
  >({
    queryKey: get1ClustersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1Clusters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1ClustersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1ClustersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPost1ClustersMappingSearchMutationKey() {
  return ['1', '/1/clusters/mapping/search', 'POST'] as const
}

export function getPost1ClustersMappingSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[0]
      options?: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1ClustersMappingSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].clusters.mapping.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1ClustersMappingSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[0]
            options?: Parameters<(typeof client)['1']['clusters']['mapping']['search']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1ClustersMappingSearchMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1ClustersMappingPendingQueryKey(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/clusters/mapping/pending', keyArgs] as const
}

export function get1ClustersMappingPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1ClustersMappingPendingQueryKey>
  >({
    queryKey: get1ClustersMappingPendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].clusters.mapping.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1ClustersMappingPending<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1ClustersMappingPendingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1ClustersMappingPendingQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function get1SecuritySourcesQueryKey() {
  return ['1', '/1/security/sources'] as const
}

export function get1SecuritySourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['1']['security']['sources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1SecuritySourcesQueryKey>
  >({
    queryKey: get1SecuritySourcesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].security.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1SecuritySources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1SecuritySourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['security']['sources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1SecuritySourcesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPut1SecuritySourcesMutationKey() {
  return ['1', '/1/security/sources', 'PUT'] as const
}

export function getPut1SecuritySourcesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['security']['sources']['put']>[0]
      options?: Parameters<(typeof client)['1']['security']['sources']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPut1SecuritySourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].security.sources.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPut1SecuritySources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['security']['sources']['put']>[0]
            options?: Parameters<(typeof client)['1']['security']['sources']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPut1SecuritySourcesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPost1SecuritySourcesAppendMutationKey() {
  return ['1', '/1/security/sources/append', 'POST'] as const
}

export function getPost1SecuritySourcesAppendMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[0]
      options?: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1SecuritySourcesAppendMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].security.sources.append.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1SecuritySourcesAppend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[0]
            options?: Parameters<(typeof client)['1']['security']['sources']['append']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1SecuritySourcesAppendMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDelete1SecuritySourcesSourceMutationKey() {
  return ['1', '/1/security/sources/{source}', 'DELETE'] as const
}

export function getDelete1SecuritySourcesSourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['security']['sources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete1SecuritySourcesSourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].security.sources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDelete1SecuritySourcesSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['security']['sources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['1']['security']['sources']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['security']['sources']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDelete1SecuritySourcesSourceMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1LogsQueryKey(options?: Parameters<(typeof client)['1']['logs']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/logs', keyArgs] as const
}

export function get1LogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['1']['logs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get1LogsQueryKey>
  >({
    queryKey: get1LogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1Logs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1LogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1LogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function get1TaskTaskIDQueryKey(params: Parameters<(typeof client)['1']['task']>[0]) {
  return ['1', '/1/task/{taskID}', params] as const
}

export function get1TaskTaskIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['task']>[0],
  options?: Parameters<ReturnType<(typeof client)['1']['task']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1TaskTaskIDQueryKey>
  >({
    queryKey: get1TaskTaskIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1']
        .task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1TaskTaskID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['task']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1TaskTaskIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['task']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1TaskTaskIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function get1IndexesIndexNameTaskTaskIDQueryKey(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0],
) {
  return ['1', '/1/indexes/{indexName}/task/{taskID}', params, params2] as const
}

export function get1IndexesIndexNameTaskTaskIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['1']['indexes']>[0],
  params2: Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get1IndexesIndexNameTaskTaskIDQueryKey>
  >({
    queryKey: get1IndexesIndexNameTaskTaskIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1']
        .indexes(params)
        .task(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function create1IndexesIndexNameTaskTaskID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1IndexesIndexNameTaskTaskIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...get1IndexesIndexNameTaskTaskIDQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPost1IndexesIndexNameOperationMutationKey() {
  return ['1', '/1/indexes/{indexName}/operation', 'POST'] as const
}

export function getPost1IndexesIndexNameOperationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['1']['indexes']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost1IndexesIndexNameOperationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['1'].indexes(params).operation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPost1IndexesIndexNameOperation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['1']['indexes']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client)['1']['indexes']>['operation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPost1IndexesIndexNameOperationMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function get1IndexesQueryKey(
  options?: Parameters<(typeof client)['1']['indexes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes', keyArgs] as const
}

export function get1IndexesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['1']['indexes']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof get1IndexesQueryKey>
  >({
    queryKey: get1IndexesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['1'].indexes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function create1Indexes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof get1IndexesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['indexes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...get1IndexesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWaitForApiKeyQueryKey(options: Parameters<typeof client.waitForApiKey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForApiKey', '/waitForApiKey', keyArgs] as const
}

export function getWaitForApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForApiKey.get>>['error'], null>,
>(options: Parameters<typeof client.waitForApiKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWaitForApiKeyQueryKey>
  >({
    queryKey: getWaitForApiKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.waitForApiKey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWaitForApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForApiKey.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWaitForApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.waitForApiKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWaitForApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWaitForTaskQueryKey(options: Parameters<typeof client.waitForTask.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForTask', '/waitForTask', keyArgs] as const
}

export function getWaitForTaskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForTask.get>>['error'], null>,
>(options: Parameters<typeof client.waitForTask.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWaitForTaskQueryKey>
  >({
    queryKey: getWaitForTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.waitForTask.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWaitForTask<
  TData = Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForTask.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWaitForTaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.waitForTask.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWaitForTaskQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWaitForAppTaskQueryKey(
  options: Parameters<typeof client.waitForAppTask.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForAppTask', '/waitForAppTask', keyArgs] as const
}

export function getWaitForAppTaskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForAppTask.get>>['error'], null>,
>(options: Parameters<typeof client.waitForAppTask.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWaitForAppTaskQueryKey>
  >({
    queryKey: getWaitForAppTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.waitForAppTask.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWaitForAppTask<
  TData = Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForAppTask.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWaitForAppTaskQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.waitForAppTask.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWaitForAppTaskQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBrowseObjectsQueryKey(options: Parameters<typeof client.browseObjects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browseObjects', '/browseObjects', keyArgs] as const
}

export function getBrowseObjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browseObjects.get>>['error'], null>,
>(options: Parameters<typeof client.browseObjects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBrowseObjectsQueryKey>
  >({
    queryKey: getBrowseObjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.browseObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBrowseObjects<
  TData = Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browseObjects.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBrowseObjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.browseObjects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBrowseObjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getGenerateSecuredApiKeyQueryKey(
  options: Parameters<typeof client.generateSecuredApiKey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['generateSecuredApiKey', '/generateSecuredApiKey', keyArgs] as const
}

export function getGenerateSecuredApiKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>['error'], null>,
>(options: Parameters<typeof client.generateSecuredApiKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGenerateSecuredApiKeyQueryKey>
  >({
    queryKey: getGenerateSecuredApiKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.generateSecuredApiKey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGenerateSecuredApiKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getGenerateSecuredApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.generateSecuredApiKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGenerateSecuredApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getAccountCopyIndexQueryKey(
  options: Parameters<typeof client.accountCopyIndex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountCopyIndex', '/accountCopyIndex', keyArgs] as const
}

export function getAccountCopyIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accountCopyIndex.get>>['error'], null>,
>(options: Parameters<typeof client.accountCopyIndex.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountCopyIndexQueryKey>
  >({
    queryKey: getAccountCopyIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.accountCopyIndex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAccountCopyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accountCopyIndex.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountCopyIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accountCopyIndex.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAccountCopyIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReplaceAllObjectsQueryKey(
  options: Parameters<typeof client.replaceAllObjects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['replaceAllObjects', '/replaceAllObjects', keyArgs] as const
}

export function getReplaceAllObjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.replaceAllObjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.replaceAllObjects.get>>['error'], null>,
>(options: Parameters<typeof client.replaceAllObjects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.replaceAllObjects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReplaceAllObjectsQueryKey>
  >({
    queryKey: getReplaceAllObjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.replaceAllObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReplaceAllObjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.replaceAllObjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.replaceAllObjects.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.replaceAllObjects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReplaceAllObjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.replaceAllObjects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getReplaceAllObjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReplaceAllObjectsWithTransformationQueryKey(
  options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'replaceAllObjectsWithTransformation',
    '/replaceAllObjectsWithTransformation',
    keyArgs,
  ] as const
}

export function getReplaceAllObjectsWithTransformationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReplaceAllObjectsWithTransformationQueryKey>
  >({
    queryKey: getReplaceAllObjectsWithTransformationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.replaceAllObjectsWithTransformation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReplaceAllObjectsWithTransformation<
  TData = Extract<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReplaceAllObjectsWithTransformationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getReplaceAllObjectsWithTransformationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getChunkedBatchQueryKey(options: Parameters<typeof client.chunkedBatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chunkedBatch', '/chunkedBatch', keyArgs] as const
}

export function getChunkedBatchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chunkedBatch.get>>['error'], null>,
>(options: Parameters<typeof client.chunkedBatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getChunkedBatchQueryKey>
  >({
    queryKey: getChunkedBatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.chunkedBatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createChunkedBatch<
  TData = Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chunkedBatch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getChunkedBatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chunkedBatch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getChunkedBatchQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSaveObjectsQueryKey(options: Parameters<typeof client.saveObjects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveObjects', '/saveObjects', keyArgs] as const
}

export function getSaveObjectsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveObjects.get>>['error'], null>,
>(options: Parameters<typeof client.saveObjects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSaveObjectsQueryKey>
  >({
    queryKey: getSaveObjectsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saveObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSaveObjects<
  TData = Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveObjects.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSaveObjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveObjects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSaveObjectsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSaveObjectsWithTransformationQueryKey(
  options: Parameters<typeof client.saveObjectsWithTransformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveObjectsWithTransformation', '/saveObjectsWithTransformation', keyArgs] as const
}

export function getSaveObjectsWithTransformationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.saveObjectsWithTransformation.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSaveObjectsWithTransformationQueryKey>
  >({
    queryKey: getSaveObjectsWithTransformationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.saveObjectsWithTransformation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSaveObjectsWithTransformation<
  TData = Extract<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSaveObjectsWithTransformationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveObjectsWithTransformation.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getSaveObjectsWithTransformationQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostDeleteObjectsMutationKey() {
  return ['deleteObjects', '/deleteObjects', 'POST'] as const
}

export function getPostDeleteObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.deleteObjects.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.deleteObjects.post>[0]
      options: Parameters<typeof client.deleteObjects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeleteObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deleteObjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDeleteObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteObjects.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.deleteObjects.post>[0]
            options: Parameters<typeof client.deleteObjects.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDeleteObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPartialUpdateObjectsMutationKey() {
  return ['partialUpdateObjects', '/partialUpdateObjects', 'POST'] as const
}

export function getPostPartialUpdateObjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.partialUpdateObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.partialUpdateObjects.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.partialUpdateObjects.post>[0]
      options: Parameters<typeof client.partialUpdateObjects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartialUpdateObjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partialUpdateObjects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPartialUpdateObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.partialUpdateObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.partialUpdateObjects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.partialUpdateObjects.post>[0]
            options: Parameters<typeof client.partialUpdateObjects.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPartialUpdateObjectsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostPartialUpdateObjectsWithTransformationMutationKey() {
  return [
    'partialUpdateObjectsWithTransformation',
    '/partialUpdateObjectsWithTransformation',
    'POST',
  ] as const
}

export function getPostPartialUpdateObjectsWithTransformationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[0]
      options: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPartialUpdateObjectsWithTransformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.partialUpdateObjectsWithTransformation.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostPartialUpdateObjectsWithTransformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[0]
            options: Parameters<typeof client.partialUpdateObjectsWithTransformation.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPartialUpdateObjectsWithTransformationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIndexExistsQueryKey(options: Parameters<typeof client.indexExists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexExists', '/indexExists', keyArgs] as const
}

export function getIndexExistsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexExists.get>>['error'], null>,
>(options: Parameters<typeof client.indexExists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexExistsQueryKey>
  >({
    queryKey: getIndexExistsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexExists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexExists<
  TData = Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexExists.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexExistsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.indexExists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getIndexExistsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSetClientApiKeyQueryKey(
  options: Parameters<typeof client.setClientApiKey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setClientApiKey', '/setClientApiKey', keyArgs] as const
}

export function getSetClientApiKeyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setClientApiKey.get>>['error'], null>,
>(options: Parameters<typeof client.setClientApiKey.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSetClientApiKeyQueryKey>
  >({
    queryKey: getSetClientApiKeyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.setClientApiKey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSetClientApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setClientApiKey.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSetClientApiKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.setClientApiKey.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSetClientApiKeyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
