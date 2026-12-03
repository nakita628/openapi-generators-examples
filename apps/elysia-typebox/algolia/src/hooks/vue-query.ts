import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{path}', '/{path}', toValue(params), keyArgs] as const
}

export function getPathQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getPathQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function usePath<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getPathQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPathQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutPathMutationKey() {
  return ['{path}', '/{path}', 'PUT'] as const
}

export function getPutPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPathMutationKey() {
  return ['{path}', '/{path}', 'POST'] as const
}

export function getPostPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['post']>[0]
            options?: Parameters<ReturnType<typeof client>['post']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePathMutationKey() {
  return ['{path}', '/{path}', 'DELETE'] as const
}

export function getDeletePathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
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
      const { data, error } = await client(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1'].indexes(toValue(params)).query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameQuery<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['query']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameQueryMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePost1IndexesQueries<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['queries']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesQueriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['facets']>[0]>,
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
        .indexes(toValue(params))
        .facets(toValue(params2))
        .query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameFacetsFacetNameQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['facets']>['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['facets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameFacetsFacetNameQueryMutationOptions<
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

export function getPost1IndexesIndexNameBrowseMutationKey() {
  return ['1', '/1/indexes/{indexName}/browse', 'POST'] as const
}

export function getPost1IndexesIndexNameBrowseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1'].indexes(toValue(params)).browse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameBrowse<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['browse']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameBrowseMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1'].indexes(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1'].indexes(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete1IndexesIndexName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete1IndexesIndexNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1IndexesIndexNameObjectIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '1',
    '/1/indexes/{indexName}/{objectID}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get1IndexesIndexNameObjectIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0],
) {
  return {
    queryKey: computed(() => get1IndexesIndexNameObjectIDQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1']
        .indexes(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1IndexesIndexNameObjectID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1IndexesIndexNameObjectIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        get1IndexesIndexNameObjectIDQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1']
          .indexes(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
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
      const { data, error } = await client['1']
        .indexes(toValue(params))(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut1IndexesIndexNameObjectIDMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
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
      const { data, error } = await client['1']
        .indexes(toValue(params))(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete1IndexesIndexNameObjectID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete1IndexesIndexNameObjectIDMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .deleteByQuery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameDeleteByQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['deleteByQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameDeleteByQueryMutationOptions<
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

export function getPost1IndexesIndexNameClearMutationKey() {
  return ['1', '/1/indexes/{indexName}/clear', 'POST'] as const
}

export function getPost1IndexesIndexNameClearMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1'].indexes(toValue(params)).clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['clear']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameClearMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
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
      const { data, error } = await client['1']
        .indexes(toValue(params))(toValue(params2))
        .partial.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameObjectIDPartial<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>>['partial']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameObjectIDPartialMutationOptions<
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

export function getPost1IndexesIndexNameBatchMutationKey() {
  return ['1', '/1/indexes/{indexName}/batch', 'POST'] as const
}

export function getPost1IndexesIndexNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1'].indexes(toValue(params)).batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameBatchMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePost1IndexesBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePost1IndexesObjects<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['indexes']['*']['objects']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesObjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1IndexesIndexNameSettingsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes/{indexName}/settings', toValue(params), keyArgs] as const
}

export function get1IndexesIndexNameSettingsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0],
) {
  return {
    queryKey: computed(() => get1IndexesIndexNameSettingsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .settings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1IndexesIndexNameSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1IndexesIndexNameSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['indexes']>['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get1IndexesIndexNameSettingsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1']
          .indexes(toValue(params))
          .settings.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1'].indexes(toValue(params)).settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut1IndexesIndexNameSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut1IndexesIndexNameSettingsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1IndexesIndexNameSynonymsObjectIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0]>,
) {
  return [
    '1',
    '/1/indexes/{indexName}/synonyms/{objectID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get1IndexesIndexNameSynonymsObjectIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => get1IndexesIndexNameSynonymsObjectIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .synonyms(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1IndexesIndexNameSynonymsObjectID<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get1IndexesIndexNameSynonymsObjectIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get1IndexesIndexNameSynonymsObjectIDQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1']
          .indexes(toValue(params))
          .synonyms(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0]>,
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .synonyms(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut1IndexesIndexNameSynonymsObjectIDMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0]>,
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
        .indexes(toValue(params))
        .synonyms(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete1IndexesIndexNameSynonymsObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['synonyms']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete1IndexesIndexNameSynonymsObjectIDMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .synonyms.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameSynonymsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameSynonymsBatchMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .synonyms.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameSynonymsClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameSynonymsClearMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .synonyms.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameSynonymsSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['synonyms']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameSynonymsSearchMutationOptions<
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

export function get1KeysQueryKey() {
  return ['1', '/1/keys'] as const
}

export function get1KeysQueryOptions(options?: Parameters<(typeof client)['1']['keys']['get']>[0]) {
  return {
    queryKey: get1KeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1Keys<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['keys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['keys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1KeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1KeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].keys.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePost1Keys<
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['keys']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1KeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1KeysKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>,
) {
  return ['1', '/1/keys/{key}', toValue(params)] as const
}

export function get1KeysKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['1']['keys']>['get']>[0],
) {
  return {
    queryKey: computed(() => get1KeysKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1']
        .keys(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1KeysKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1KeysKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['keys']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get1KeysKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1']
          .keys(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>) {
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
      const { data, error } = await client['1'].keys(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut1KeysKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>) {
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
      const { data, error } = await client['1'].keys(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete1KeysKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete1KeysKeyMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>) {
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
      const { data, error } = await client['1'].keys(toValue(params)).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1KeysKeyRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['keys']>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['keys']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1KeysKeyRestoreMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1IndexesIndexNameRulesObjectIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0]>,
) {
  return [
    '1',
    '/1/indexes/{indexName}/rules/{objectID}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function get1IndexesIndexNameRulesObjectIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>[0],
) {
  return {
    queryKey: computed(() => get1IndexesIndexNameRulesObjectIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .rules(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1IndexesIndexNameRulesObjectID<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get1IndexesIndexNameRulesObjectIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get1IndexesIndexNameRulesObjectIDQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1']
          .indexes(toValue(params))
          .rules(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0]>,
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .rules(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePut1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut1IndexesIndexNameRulesObjectIDMutationOptions<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0]>,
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .rules(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete1IndexesIndexNameRulesObjectID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete1IndexesIndexNameRulesObjectIDMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .rules.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameRulesBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameRulesBatchMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .rules.clear.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameRulesClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['clear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameRulesClearMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .rules.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameRulesSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['indexes']>['rules']['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameRulesSearchMutationOptions<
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

export function getPost1DictionariesDictionaryNameBatchMutationKey() {
  return ['1', '/1/dictionaries/{dictionaryName}/batch', 'POST'] as const
}

export function getPost1DictionariesDictionaryNameBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['dictionaries']>[0]>) {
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
      const { data, error } = await client['1']
        .dictionaries(toValue(params))
        .batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1DictionariesDictionaryNameBatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['dictionaries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1DictionariesDictionaryNameBatchMutationOptions<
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['dictionaries']>[0]>) {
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
      const { data, error } = await client['1']
        .dictionaries(toValue(params))
        .search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1DictionariesDictionaryNameSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['1']['dictionaries']>['search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['dictionaries']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1DictionariesDictionaryNameSearchMutationOptions<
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

export function get1DictionariesSettingsQueryKey() {
  return ['1', '/1/dictionaries/*/settings'] as const
}

export function get1DictionariesSettingsQueryOptions(
  options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['get']>[0],
) {
  return {
    queryKey: get1DictionariesSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].dictionaries['*'].settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1DictionariesSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1DictionariesSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['dictionaries']['*']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1DictionariesSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].dictionaries['*'].settings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePut1DictionariesSettings<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['settings']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut1DictionariesSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1DictionariesLanguagesQueryKey() {
  return ['1', '/1/dictionaries/*/languages'] as const
}

export function get1DictionariesLanguagesQueryOptions(
  options?: Parameters<(typeof client)['1']['dictionaries']['*']['languages']['get']>[0],
) {
  return {
    queryKey: get1DictionariesLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].dictionaries['*'].languages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1DictionariesLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['dictionaries']['*']['languages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1DictionariesLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['dictionaries']['*']['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1DictionariesLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].dictionaries['*'].languages.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get1ClustersMappingQueryKey(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/clusters/mapping', keyArgs] as const
}

export function get1ClustersMappingQueryOptions(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0],
) {
  return {
    queryKey: get1ClustersMappingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].clusters.mapping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1ClustersMapping<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1ClustersMappingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['mapping']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1ClustersMappingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].clusters.mapping.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePost1ClustersMapping<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1ClustersMappingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePost1ClustersMappingBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1ClustersMappingBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1ClustersMappingTopQueryKey() {
  return ['1', '/1/clusters/mapping/top'] as const
}

export function get1ClustersMappingTopQueryOptions(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['top']['get']>[0],
) {
  return {
    queryKey: get1ClustersMappingTopQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].clusters.mapping.top.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1ClustersMappingTop<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['top']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1ClustersMappingTopQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['mapping']['top']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1ClustersMappingTopQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].clusters.mapping.top.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get1ClustersMappingUserIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['clusters']['mapping']>[0]>,
) {
  return ['1', '/1/clusters/mapping/{userID}', toValue(params)] as const
}

export function get1ClustersMappingUserIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['clusters']['mapping']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>[0],
) {
  return {
    queryKey: computed(() => get1ClustersMappingUserIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].clusters
        .mapping(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1ClustersMappingUserID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['clusters']['mapping']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1ClustersMappingUserIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['clusters']['mapping']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get1ClustersMappingUserIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].clusters
          .mapping(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['clusters']['mapping']>[0]>) {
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
      const { data, error } = await client['1'].clusters
        .mapping(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete1ClustersMappingUserID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['clusters']['mapping']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['clusters']['mapping']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete1ClustersMappingUserIDMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1ClustersQueryKey() {
  return ['1', '/1/clusters'] as const
}

export function get1ClustersQueryOptions(
  options?: Parameters<(typeof client)['1']['clusters']['get']>[0],
) {
  return {
    queryKey: get1ClustersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].clusters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1Clusters<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1ClustersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1ClustersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].clusters.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePost1ClustersMappingSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1ClustersMappingSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1ClustersMappingPendingQueryKey(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/clusters/mapping/pending', keyArgs] as const
}

export function get1ClustersMappingPendingQueryOptions(
  options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0],
) {
  return {
    queryKey: get1ClustersMappingPendingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].clusters.mapping.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1ClustersMappingPending<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['clusters']['mapping']['pending']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1ClustersMappingPendingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['clusters']['mapping']['pending']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1ClustersMappingPendingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].clusters.mapping.pending.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get1SecuritySourcesQueryKey() {
  return ['1', '/1/security/sources'] as const
}

export function get1SecuritySourcesQueryOptions(
  options?: Parameters<(typeof client)['1']['security']['sources']['get']>[0],
) {
  return {
    queryKey: get1SecuritySourcesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].security.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1SecuritySources<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['security']['sources']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1SecuritySourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['security']['sources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1SecuritySourcesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].security.sources.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePut1SecuritySources<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPut1SecuritySourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePost1SecuritySourcesAppend<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['1']['security']['sources']['append']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1SecuritySourcesAppendMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['security']['sources']>[0]>) {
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
      const { data, error } = await client['1'].security
        .sources(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete1SecuritySourcesSource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['security']['sources']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['security']['sources']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete1SecuritySourcesSourceMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get1LogsQueryKey(options?: Parameters<(typeof client)['1']['logs']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/logs', keyArgs] as const
}

export function get1LogsQueryOptions(options?: Parameters<(typeof client)['1']['logs']['get']>[0]) {
  return {
    queryKey: get1LogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1Logs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['logs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['logs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['logs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1LogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1LogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].logs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get1TaskTaskIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['task']>[0]>,
) {
  return ['1', '/1/task/{taskID}', toValue(params)] as const
}

export function get1TaskTaskIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['task']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['1']['task']>['get']>[0],
) {
  return {
    queryKey: computed(() => get1TaskTaskIDQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1']
        .task(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1TaskTaskID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['task']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['1']['task']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1TaskTaskIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['1']['task']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get1TaskTaskIDQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1']
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get1IndexesIndexNameTaskTaskIDQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0]>,
) {
  return ['1', '/1/indexes/{indexName}/task/{taskID}', toValue(params), toValue(params2)] as const
}

export function get1IndexesIndexNameTaskTaskIDQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>[0],
) {
  return {
    queryKey: computed(() => get1IndexesIndexNameTaskTaskIDQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .task(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use1IndexesIndexNameTaskTaskID<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['1']['indexes']>['task']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get1IndexesIndexNameTaskTaskIDQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['1']['indexes']>['task']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get1IndexesIndexNameTaskTaskIDQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1']
          .indexes(toValue(params))
          .task(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>) {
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
      const { data, error } = await client['1']
        .indexes(toValue(params))
        .operation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost1IndexesIndexNameOperation<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['1']['indexes']>['operation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['1']['indexes']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost1IndexesIndexNameOperationMutationOptions<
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

export function get1IndexesQueryKey(
  options?: Parameters<(typeof client)['1']['indexes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['1', '/1/indexes', keyArgs] as const
}

export function get1IndexesQueryOptions(
  options?: Parameters<(typeof client)['1']['indexes']['get']>[0],
) {
  return {
    queryKey: get1IndexesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['1'].indexes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use1Indexes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['1']['indexes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get1IndexesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['1']['indexes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: get1IndexesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['1'].indexes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWaitForApiKeyQueryKey(options: Parameters<typeof client.waitForApiKey.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForApiKey', '/waitForApiKey', keyArgs] as const
}

export function getWaitForApiKeyQueryOptions(
  options: Parameters<typeof client.waitForApiKey.get>[0],
) {
  return {
    queryKey: getWaitForApiKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.waitForApiKey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWaitForApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForApiKey.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.waitForApiKey.get>>, { error: null }>['data'],
          ReturnType<typeof getWaitForApiKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.waitForApiKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWaitForApiKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.waitForApiKey.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWaitForTaskQueryKey(options: Parameters<typeof client.waitForTask.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForTask', '/waitForTask', keyArgs] as const
}

export function getWaitForTaskQueryOptions(options: Parameters<typeof client.waitForTask.get>[0]) {
  return {
    queryKey: getWaitForTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.waitForTask.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWaitForTask<
  TData = Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForTask.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.waitForTask.get>>, { error: null }>['data'],
          ReturnType<typeof getWaitForTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.waitForTask.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWaitForTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.waitForTask.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getWaitForAppTaskQueryKey(
  options: Parameters<typeof client.waitForAppTask.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['waitForAppTask', '/waitForAppTask', keyArgs] as const
}

export function getWaitForAppTaskQueryOptions(
  options: Parameters<typeof client.waitForAppTask.get>[0],
) {
  return {
    queryKey: getWaitForAppTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.waitForAppTask.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWaitForAppTask<
  TData = Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.waitForAppTask.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.waitForAppTask.get>>, { error: null }>['data'],
          ReturnType<typeof getWaitForAppTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.waitForAppTask.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWaitForAppTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.waitForAppTask.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getBrowseObjectsQueryKey(options: Parameters<typeof client.browseObjects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['browseObjects', '/browseObjects', keyArgs] as const
}

export function getBrowseObjectsQueryOptions(
  options: Parameters<typeof client.browseObjects.get>[0],
) {
  return {
    queryKey: getBrowseObjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.browseObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useBrowseObjects<
  TData = Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.browseObjects.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.browseObjects.get>>, { error: null }>['data'],
          ReturnType<typeof getBrowseObjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.browseObjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getBrowseObjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.browseObjects.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getGenerateSecuredApiKeyQueryKey(
  options: Parameters<typeof client.generateSecuredApiKey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['generateSecuredApiKey', '/generateSecuredApiKey', keyArgs] as const
}

export function getGenerateSecuredApiKeyQueryOptions(
  options: Parameters<typeof client.generateSecuredApiKey.get>[0],
) {
  return {
    queryKey: getGenerateSecuredApiKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.generateSecuredApiKey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGenerateSecuredApiKey<
  TData = Extract<
    Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.generateSecuredApiKey.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGenerateSecuredApiKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.generateSecuredApiKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGenerateSecuredApiKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.generateSecuredApiKey.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAccountCopyIndexQueryKey(
  options: Parameters<typeof client.accountCopyIndex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['accountCopyIndex', '/accountCopyIndex', keyArgs] as const
}

export function getAccountCopyIndexQueryOptions(
  options: Parameters<typeof client.accountCopyIndex.get>[0],
) {
  return {
    queryKey: getAccountCopyIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.accountCopyIndex.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAccountCopyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.accountCopyIndex.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.accountCopyIndex.get>>, { error: null }>['data'],
          ReturnType<typeof getAccountCopyIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.accountCopyIndex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAccountCopyIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.accountCopyIndex.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReplaceAllObjectsQueryKey(
  options: Parameters<typeof client.replaceAllObjects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['replaceAllObjects', '/replaceAllObjects', keyArgs] as const
}

export function getReplaceAllObjectsQueryOptions(
  options: Parameters<typeof client.replaceAllObjects.get>[0],
) {
  return {
    queryKey: getReplaceAllObjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.replaceAllObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReplaceAllObjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.replaceAllObjects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.replaceAllObjects.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.replaceAllObjects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.replaceAllObjects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReplaceAllObjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.replaceAllObjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReplaceAllObjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.replaceAllObjects.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function getReplaceAllObjectsWithTransformationQueryOptions(
  options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0],
) {
  return {
    queryKey: getReplaceAllObjectsWithTransformationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.replaceAllObjectsWithTransformation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReplaceAllObjectsWithTransformation<
  TData = Extract<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.replaceAllObjectsWithTransformation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReplaceAllObjectsWithTransformationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.replaceAllObjectsWithTransformation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReplaceAllObjectsWithTransformationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.replaceAllObjectsWithTransformation.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChunkedBatchQueryKey(options: Parameters<typeof client.chunkedBatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chunkedBatch', '/chunkedBatch', keyArgs] as const
}

export function getChunkedBatchQueryOptions(
  options: Parameters<typeof client.chunkedBatch.get>[0],
) {
  return {
    queryKey: getChunkedBatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chunkedBatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChunkedBatch<
  TData = Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chunkedBatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chunkedBatch.get>>, { error: null }>['data'],
          ReturnType<typeof getChunkedBatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.chunkedBatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChunkedBatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chunkedBatch.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSaveObjectsQueryKey(options: Parameters<typeof client.saveObjects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveObjects', '/saveObjects', keyArgs] as const
}

export function getSaveObjectsQueryOptions(options: Parameters<typeof client.saveObjects.get>[0]) {
  return {
    queryKey: getSaveObjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saveObjects.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSaveObjects<
  TData = Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saveObjects.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.saveObjects.get>>, { error: null }>['data'],
          ReturnType<typeof getSaveObjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveObjects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSaveObjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saveObjects.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSaveObjectsWithTransformationQueryKey(
  options: Parameters<typeof client.saveObjectsWithTransformation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saveObjectsWithTransformation', '/saveObjectsWithTransformation', keyArgs] as const
}

export function getSaveObjectsWithTransformationQueryOptions(
  options: Parameters<typeof client.saveObjectsWithTransformation.get>[0],
) {
  return {
    queryKey: getSaveObjectsWithTransformationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saveObjectsWithTransformation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSaveObjectsWithTransformation<
  TData = Extract<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.saveObjectsWithTransformation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSaveObjectsWithTransformationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.saveObjectsWithTransformation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSaveObjectsWithTransformationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saveObjectsWithTransformation.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostDeleteObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.deleteObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.deleteObjects.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.deleteObjects.post>[0]
            options: Parameters<typeof client.deleteObjects.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeleteObjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPartialUpdateObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.partialUpdateObjects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPartialUpdateObjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostPartialUpdateObjectsWithTransformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.partialUpdateObjectsWithTransformation.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPartialUpdateObjectsWithTransformationMutationOptions<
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

export function getIndexExistsQueryKey(options: Parameters<typeof client.indexExists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexExists', '/indexExists', keyArgs] as const
}

export function getIndexExistsQueryOptions(options: Parameters<typeof client.indexExists.get>[0]) {
  return {
    queryKey: getIndexExistsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.indexExists.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexExists<
  TData = Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexExists.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.indexExists.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexExistsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.indexExists.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexExistsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.indexExists.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSetClientApiKeyQueryKey(
  options: Parameters<typeof client.setClientApiKey.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['setClientApiKey', '/setClientApiKey', keyArgs] as const
}

export function getSetClientApiKeyQueryOptions(
  options: Parameters<typeof client.setClientApiKey.get>[0],
) {
  return {
    queryKey: getSetClientApiKeyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.setClientApiKey.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSetClientApiKey<
  TData = Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.setClientApiKey.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.setClientApiKey.get>>, { error: null }>['data'],
          ReturnType<typeof getSetClientApiKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.setClientApiKey.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSetClientApiKeyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.setClientApiKey.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
