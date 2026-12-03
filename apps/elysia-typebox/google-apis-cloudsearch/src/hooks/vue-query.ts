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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1InitializeCustomerKey() {
  return ['v1:initializeCustomer'] as const
}

export function getPostV1DebugNameItemsSearchByViewUrlMutationKey() {
  return ['v1', '/v1/debug/{name}/items:searchByViewUrl', 'POST'] as const
}

export function getPostV1DebugNameItemsSearchByViewUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DebugNameItemsSearchByViewUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .debug(toValue(params))
        ['items:searchByViewUrl'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DebugNameItemsSearchByViewUrl<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.debug>['items:searchByViewUrl']['post']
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
  const mutationDefaults = getPostV1DebugNameItemsSearchByViewUrlMutationOptions<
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

export function getV1DebugParentItemsForunmappedidentityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.debug>['items:forunmappedidentity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/debug/{parent}/items:forunmappedidentity', toValue(params), keyArgs] as const
}

export function getV1DebugParentItemsForunmappedidentityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.debug>['items:forunmappedidentity']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DebugParentItemsForunmappedidentityQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .debug(toValue(params))
        ['items:forunmappedidentity'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DebugParentItemsForunmappedidentity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debug>['items:forunmappedidentity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.debug>['items:forunmappedidentity']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.debug>['items:forunmappedidentity']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.debug>['items:forunmappedidentity']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DebugParentItemsForunmappedidentityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.debug>['items:forunmappedidentity']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1DebugParentItemsForunmappedidentityQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .debug(toValue(params))
          ['items:forunmappedidentity'].get({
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

export function getV1DebugParentUnmappedidsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.debug>['unmappedids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/debug/{parent}/unmappedids', toValue(params), keyArgs] as const
}

export function getV1DebugParentUnmappedidsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.debug>['unmappedids']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DebugParentUnmappedidsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .debug(toValue(params))
        .unmappedids.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DebugParentUnmappedids<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.debug>['unmappedids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.debug>['unmappedids']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.debug>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.debug>['unmappedids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.debug>['unmappedids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DebugParentUnmappedidsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.debug>['unmappedids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DebugParentUnmappedidsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .debug(toValue(params))
          .unmappedids.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1IndexingNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indexing>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indexing/{name}', toValue(params), keyArgs] as const
}

export function getV1IndexingNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indexing>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndexingNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .indexing(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1IndexingName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndexingNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indexing>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1IndexingNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .indexing(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1IndexingNameMutationKey() {
  return ['v1', '/v1/indexing/{name}', 'DELETE'] as const
}

export function getDeleteV1IndexingNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.indexing>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.indexing>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IndexingNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.indexing(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IndexingName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.indexing>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.indexing>['delete']>[1]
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
  const mutationDefaults = getDeleteV1IndexingNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1IndexingNameItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indexing>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indexing/{name}/items', toValue(params), keyArgs] as const
}

export function getV1IndexingNameItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indexing>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndexingNameItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .indexing(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1IndexingNameItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndexingNameItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indexing>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1IndexingNameItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .indexing(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1IndexingNameItemsDeleteQueueItemsMutationKey() {
  return ['v1', '/v1/indexing/{name}/items:deleteQueueItems', 'POST'] as const
}

export function getPostV1IndexingNameItemsDeleteQueueItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IndexingNameItemsDeleteQueueItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .indexing(toValue(params))
        ['items:deleteQueueItems'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1IndexingNameItemsDeleteQueueItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.indexing>['items:deleteQueueItems']['post']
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
  const mutationDefaults = getPostV1IndexingNameItemsDeleteQueueItemsMutationOptions<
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

export function getPostV1IndexingNameItemsPollMutationKey() {
  return ['v1', '/v1/indexing/{name}/items:poll', 'POST'] as const
}

export function getPostV1IndexingNameItemsPollMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:poll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:poll']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.indexing>['items:poll']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.indexing>['items:poll']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IndexingNameItemsPollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .indexing(toValue(params))
        ['items:poll'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1IndexingNameItemsPoll<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:poll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:poll']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.indexing>['items:poll']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.indexing>['items:poll']['post']>[1]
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
  const mutationDefaults = getPostV1IndexingNameItemsPollMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1IndexingNameItemsUnreserveMutationKey() {
  return ['v1', '/v1/indexing/{name}/items:unreserve', 'POST'] as const
}

export function getPostV1IndexingNameItemsUnreserveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:unreserve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:unreserve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.indexing>['items:unreserve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.indexing>['items:unreserve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IndexingNameItemsUnreserveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .indexing(toValue(params))
        ['items:unreserve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1IndexingNameItemsUnreserve<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:unreserve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['items:unreserve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.indexing>['items:unreserve']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.indexing>['items:unreserve']['post']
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
  const mutationDefaults = getPostV1IndexingNameItemsUnreserveMutationOptions<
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

export function getV1IndexingNameSchemaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/indexing/{name}/schema', toValue(params), keyArgs] as const
}

export function getV1IndexingNameSchemaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IndexingNameSchemaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .indexing(toValue(params))
        .schema.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1IndexingNameSchema<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IndexingNameSchemaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1IndexingNameSchemaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .indexing(toValue(params))
          .schema.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1IndexingNameSchemaMutationKey() {
  return ['v1', '/v1/indexing/{name}/schema', 'PUT'] as const
}

export function getPutV1IndexingNameSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.indexing>['schema']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1IndexingNameSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.indexing(toValue(params)).schema.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1IndexingNameSchema<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.indexing>['schema']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['put']>[1]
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
  const mutationDefaults = getPutV1IndexingNameSchemaMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV1IndexingNameSchemaMutationKey() {
  return ['v1', '/v1/indexing/{name}/schema', 'DELETE'] as const
}

export function getDeleteV1IndexingNameSchemaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IndexingNameSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.indexing(toValue(params)).schema.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IndexingNameSchema<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.indexing>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.indexing>['schema']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.indexing>['schema']['delete']>[1]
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
  const mutationDefaults = getDeleteV1IndexingNameSchemaMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1MediaResourceNameMutationKey() {
  return ['v1', '/v1/media/{resourceName}', 'POST'] as const
}

export function getPostV1MediaResourceNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.media>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.media>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.media>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.media>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.media>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MediaResourceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.media(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MediaResourceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.media>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.media>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.media>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.media>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.media>['post']>[1]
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
  const mutationDefaults = getPostV1MediaResourceNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1QuerySearchMutationKey() {
  return ['v1', '/v1/query/search', 'POST'] as const
}

export function getPostV1QuerySearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.query.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.query.search.post>[0]
      options?: Parameters<typeof client.v1.query.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QuerySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.query.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1QuerySearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.query.search.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.query.search.post>[0]
            options?: Parameters<typeof client.v1.query.search.post>[1]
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
  const mutationDefaults = getPostV1QuerySearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1QuerySourcesQueryKey(
  options?: Parameters<typeof client.v1.query.sources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/query/sources', keyArgs] as const
}

export function getV1QuerySourcesQueryOptions(
  options?: Parameters<typeof client.v1.query.sources.get>[0],
) {
  return {
    queryKey: getV1QuerySourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.query.sources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1QuerySources<
  TData = Extract<Awaited<ReturnType<typeof client.v1.query.sources.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.sources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.query.sources.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.query.sources.get>>, { error: null }>['data'],
          ReturnType<typeof getV1QuerySourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.query.sources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1QuerySourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.query.sources.get({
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

export function getPostV1QuerySuggestMutationKey() {
  return ['v1', '/v1/query/suggest', 'POST'] as const
}

export function getPostV1QuerySuggestMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.suggest.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.query.suggest.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.query.suggest.post>[0]
      options?: Parameters<typeof client.v1.query.suggest.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QuerySuggestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.query.suggest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1QuerySuggest<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.suggest.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.query.suggest.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.query.suggest.post>[0]
            options?: Parameters<typeof client.v1.query.suggest.post>[1]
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
  const mutationDefaults = getPostV1QuerySuggestMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SettingsCustomerQueryKey() {
  return ['v1', '/v1/settings/customer'] as const
}

export function getV1SettingsCustomerQueryOptions(
  options?: Parameters<typeof client.v1.settings.customer.get>[0],
) {
  return {
    queryKey: getV1SettingsCustomerQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.settings.customer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SettingsCustomer<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.settings.customer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.settings.customer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.customer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.customer.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SettingsCustomerQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.settings.customer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SettingsCustomerQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.settings.customer.get({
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

export function getPatchV1SettingsCustomerMutationKey() {
  return ['v1', '/v1/settings/customer', 'PATCH'] as const
}

export function getPatchV1SettingsCustomerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.settings.customer.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.settings.customer.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.settings.customer.patch>[0]
      options?: Parameters<typeof client.v1.settings.customer.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SettingsCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings.customer.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1SettingsCustomer<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.settings.customer.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.customer.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.settings.customer.patch>[0]
            options?: Parameters<typeof client.v1.settings.customer.patch>[1]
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
  const mutationDefaults = getPatchV1SettingsCustomerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SettingsDatasourcesQueryKey(
  options?: Parameters<typeof client.v1.settings.datasources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/settings/datasources', keyArgs] as const
}

export function getV1SettingsDatasourcesQueryOptions(
  options?: Parameters<typeof client.v1.settings.datasources.get>[0],
) {
  return {
    queryKey: getV1SettingsDatasourcesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.settings.datasources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SettingsDatasources<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.settings.datasources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.settings.datasources.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.datasources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.datasources.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SettingsDatasourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.settings.datasources.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SettingsDatasourcesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.settings.datasources.get({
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

export function getPostV1SettingsDatasourcesMutationKey() {
  return ['v1', '/v1/settings/datasources', 'POST'] as const
}

export function getPostV1SettingsDatasourcesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.settings.datasources.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.settings.datasources.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.settings.datasources.post>[0]
      options?: Parameters<typeof client.v1.settings.datasources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SettingsDatasourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings.datasources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SettingsDatasources<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.settings.datasources.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.datasources.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.settings.datasources.post>[0]
            options?: Parameters<typeof client.v1.settings.datasources.post>[1]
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
  const mutationDefaults = getPostV1SettingsDatasourcesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SettingsSearchapplicationsQueryKey(
  options?: Parameters<typeof client.v1.settings.searchapplications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/settings/searchapplications', keyArgs] as const
}

export function getV1SettingsSearchapplicationsQueryOptions(
  options?: Parameters<typeof client.v1.settings.searchapplications.get>[0],
) {
  return {
    queryKey: getV1SettingsSearchapplicationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.settings.searchapplications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SettingsSearchapplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.settings.searchapplications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.settings.searchapplications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.searchapplications.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.searchapplications.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SettingsSearchapplicationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.settings.searchapplications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SettingsSearchapplicationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.settings.searchapplications.get({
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

export function getPostV1SettingsSearchapplicationsMutationKey() {
  return ['v1', '/v1/settings/searchapplications', 'POST'] as const
}

export function getPostV1SettingsSearchapplicationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.settings.searchapplications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.settings.searchapplications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.settings.searchapplications.post>[0]
      options?: Parameters<typeof client.v1.settings.searchapplications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SettingsSearchapplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings.searchapplications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1SettingsSearchapplications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.settings.searchapplications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.settings.searchapplications.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.settings.searchapplications.post>[0]
            options?: Parameters<typeof client.v1.settings.searchapplications.post>[1]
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
  const mutationDefaults = getPostV1SettingsSearchapplicationsMutationOptions<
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

export function getV1SettingsNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/settings/{name}', toValue(params), keyArgs] as const
}

export function getV1SettingsNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SettingsNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SettingsName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SettingsNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SettingsNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1SettingsNameMutationKey() {
  return ['v1', '/v1/settings/{name}', 'PUT'] as const
}

export function getPutV1SettingsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.settings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.settings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1SettingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1SettingsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.settings>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.settings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.settings>['put']>[1]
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
  const mutationDefaults = getPutV1SettingsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1SettingsNameMutationKey() {
  return ['v1', '/v1/settings/{name}', 'DELETE'] as const
}

export function getDeleteV1SettingsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SettingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1SettingsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.settings>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.settings>['delete']>[1]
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
  const mutationDefaults = getDeleteV1SettingsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1SettingsNameMutationKey() {
  return ['v1', '/v1/settings/{name}', 'PATCH'] as const
}

export function getPatchV1SettingsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.settings>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.settings>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SettingsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.settings(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1SettingsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.settings>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.settings>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.settings>['patch']>[1]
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
  const mutationDefaults = getPatchV1SettingsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1StatsIndexQueryKey(options?: Parameters<typeof client.v1.stats.index.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/index', keyArgs] as const
}

export function getV1StatsIndexQueryOptions(
  options?: Parameters<typeof client.v1.stats.index.get>[0],
) {
  return {
    queryKey: getV1StatsIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats.index.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v1.stats.index.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stats.index.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stats.index.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.stats.index.get>>, { error: null }>['data'],
          ReturnType<typeof getV1StatsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.stats.index.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats.index.get({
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

export function getV1StatsIndexNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.index>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.index>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/index/{name}', toValue(params), keyArgs] as const
}

export function getV1StatsIndexNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.index>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.index>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StatsIndexNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats
        .index(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.index>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.index>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.index>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.index>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.index>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsIndexNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stats.index>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StatsIndexNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats
          .index(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StatsQueryQueryKey(options?: Parameters<typeof client.v1.stats.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/query', keyArgs] as const
}

export function getV1StatsQueryQueryOptions(
  options?: Parameters<typeof client.v1.stats.query.get>[0],
) {
  return {
    queryKey: getV1StatsQueryQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsQuery<
  TData = Extract<Awaited<ReturnType<typeof client.v1.stats.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stats.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stats.query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.stats.query.get>>, { error: null }>['data'],
          ReturnType<typeof getV1StatsQueryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.stats.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsQueryQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats.query.get({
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

export function getV1StatsQueryNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.query>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/query/{name}', toValue(params), keyArgs] as const
}

export function getV1StatsQueryNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.query>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.query>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StatsQueryNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats
        .query(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsQueryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.query>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.query>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.query>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.query>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsQueryNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stats.query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StatsQueryNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats
          .query(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StatsSearchapplicationQueryKey(
  options?: Parameters<typeof client.v1.stats.searchapplication.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/searchapplication', keyArgs] as const
}

export function getV1StatsSearchapplicationQueryOptions(
  options?: Parameters<typeof client.v1.stats.searchapplication.get>[0],
) {
  return {
    queryKey: getV1StatsSearchapplicationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats.searchapplication.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsSearchapplication<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.stats.searchapplication.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.stats.searchapplication.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.stats.searchapplication.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.stats.searchapplication.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsSearchapplicationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.stats.searchapplication.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsSearchapplicationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats.searchapplication.get({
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

export function getV1StatsSessionQueryKey(
  options?: Parameters<typeof client.v1.stats.session.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/session', keyArgs] as const
}

export function getV1StatsSessionQueryOptions(
  options?: Parameters<typeof client.v1.stats.session.get>[0],
) {
  return {
    queryKey: getV1StatsSessionQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsSession<
  TData = Extract<Awaited<ReturnType<typeof client.v1.stats.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stats.session.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stats.session.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.stats.session.get>>, { error: null }>['data'],
          ReturnType<typeof getV1StatsSessionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.stats.session.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsSessionQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats.session.get({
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

export function getV1StatsSessionNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.session>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.session>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/session/{name}', toValue(params), keyArgs] as const
}

export function getV1StatsSessionNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.session>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.session>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StatsSessionNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats
        .session(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsSessionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.session>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.session>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.session>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.session>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.session>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsSessionNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stats.session>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StatsSessionNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats
          .session(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1StatsUserQueryKey(options?: Parameters<typeof client.v1.stats.user.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/user', keyArgs] as const
}

export function getV1StatsUserQueryOptions(
  options?: Parameters<typeof client.v1.stats.user.get>[0],
) {
  return {
    queryKey: getV1StatsUserQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsUser<
  TData = Extract<Awaited<ReturnType<typeof client.v1.stats.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stats.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.stats.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.stats.user.get>>, { error: null }>['data'],
          ReturnType<typeof getV1StatsUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.stats.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1StatsUserQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats.user.get({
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

export function getV1StatsUserNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.user>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.user>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/stats/user/{name}', toValue(params), keyArgs] as const
}

export function getV1StatsUserNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.user>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.stats.user>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1StatsUserNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.stats
        .user(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1StatsUserName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.stats.user>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.stats.user>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.user>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.stats.user>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1StatsUserNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.stats.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1StatsUserNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.stats
          .user(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return ['v1', '/v1/{name}', toValue(params)] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1NameLroQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['lro']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}/lro', toValue(params), keyArgs] as const
}

export function getV1NameLroQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['lro']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameLroQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .lro.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1NameLro<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['lro']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['lro']['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['lro']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['lro']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameLroQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['lro']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameLroQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .lro.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1InitializeCustomerMutationKey() {
  return ['v1:initializeCustomer', '/v1:initializeCustomer', 'POST'] as const
}

export function getPostV1InitializeCustomerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1:initializeCustomer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['v1:initializeCustomer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['v1:initializeCustomer']['post']>[0]
      options?: Parameters<(typeof client)['v1:initializeCustomer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InitializeCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['v1:initializeCustomer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InitializeCustomer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['v1:initializeCustomer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['v1:initializeCustomer']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['v1:initializeCustomer']['post']>[0]
            options?: Parameters<(typeof client)['v1:initializeCustomer']['post']>[1]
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
  const mutationDefaults = getPostV1InitializeCustomerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
