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

export function getApiKey() {
  return ['api'] as const
}

export function getApiPublicAnnotationQueuesQueryKey(
  options?: Parameters<(typeof client.api.public)['annotation-queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/annotation-queues', keyArgs] as const
}

export function getApiPublicAnnotationQueuesQueryOptions(
  options?: Parameters<(typeof client.api.public)['annotation-queues']['get']>[0],
) {
  return {
    queryKey: getApiPublicAnnotationQueuesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['annotation-queues'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicAnnotationQueues<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicAnnotationQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public)['annotation-queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicAnnotationQueuesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['annotation-queues'].get({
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

export function getPostApiPublicAnnotationQueuesMutationKey() {
  return ['api', '/api/public/annotation-queues', 'POST'] as const
}

export function getPostApiPublicAnnotationQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public)['annotation-queues']['post']>[0]
      options?: Parameters<(typeof client.api.public)['annotation-queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicAnnotationQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['annotation-queues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicAnnotationQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['annotation-queues']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public)['annotation-queues']['post']>[0]
            options?: Parameters<(typeof client.api.public)['annotation-queues']['post']>[1]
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
  const mutationDefaults = getPostApiPublicAnnotationQueuesMutationOptions<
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

export function getApiPublicAnnotationQueuesQueueIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
) {
  return ['api', '/api/public/annotation-queues/{queueId}', toValue(params)] as const
}

export function getApiPublicAnnotationQueuesQueueIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicAnnotationQueuesQueueIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['annotation-queues'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicAnnotationQueuesQueueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicAnnotationQueuesQueueIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicAnnotationQueuesQueueIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['annotation-queues'](toValue(params)).get({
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

export function getApiPublicAnnotationQueuesQueueIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/annotation-queues/{queueId}/items', toValue(params), keyArgs] as const
}

export function getApiPublicAnnotationQueuesQueueIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiPublicAnnotationQueuesQueueIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['annotation-queues'](
        toValue(params),
      ).items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicAnnotationQueuesQueueIdItems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicAnnotationQueuesQueueIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.public)['annotation-queues']>['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPublicAnnotationQueuesQueueIdItemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['annotation-queues'](
          toValue(params),
        ).items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPublicAnnotationQueuesQueueIdItemsMutationKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/items', 'POST'] as const
}

export function getPostApiPublicAnnotationQueuesQueueIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicAnnotationQueuesQueueIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['annotation-queues'](
        toValue(params),
      ).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicAnnotationQueuesQueueIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['items']['post']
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
  const mutationDefaults = getPostApiPublicAnnotationQueuesQueueIdItemsMutationOptions<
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

export function getApiPublicAnnotationQueuesQueueIdItemsItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0]
  >,
) {
  return [
    'api',
    '/api/public/annotation-queues/{queueId}/items/{itemId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getApiPublicAnnotationQueuesQueueIdItemsItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiPublicAnnotationQueuesQueueIdItemsItemIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['annotation-queues'](toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicAnnotationQueuesQueueIdItemsItemId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.public)['annotation-queues']>['items']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.public)['annotation-queues']>['items']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicAnnotationQueuesQueueIdItemsItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPublicAnnotationQueuesQueueIdItemsItemIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['annotation-queues'](toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicAnnotationQueuesQueueIdItemsItemIdMutationKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/items/{itemId}', 'DELETE'] as const
}

export function getDeleteApiPublicAnnotationQueuesQueueIdItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicAnnotationQueuesQueueIdItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['annotation-queues'](toValue(params))
        .items(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicAnnotationQueuesQueueIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.public)['annotation-queues']>['items']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['delete']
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
  const mutationDefaults = getDeleteApiPublicAnnotationQueuesQueueIdItemsItemIdMutationOptions<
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

export function getPatchApiPublicAnnotationQueuesQueueIdItemsItemIdMutationKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/items/{itemId}', 'PATCH'] as const
}

export function getPatchApiPublicAnnotationQueuesQueueIdItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicAnnotationQueuesQueueIdItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['annotation-queues'](toValue(params))
        .items(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicAnnotationQueuesQueueIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.api.public)['annotation-queues']>['items']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.api.public)['annotation-queues']>['items']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['items']
              >['patch']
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
  const mutationDefaults = getPatchApiPublicAnnotationQueuesQueueIdItemsItemIdMutationOptions<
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

export function getPostApiPublicAnnotationQueuesQueueIdAssignmentsMutationKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/assignments', 'POST'] as const
}

export function getPostApiPublicAnnotationQueuesQueueIdAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicAnnotationQueuesQueueIdAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['annotation-queues'](
        toValue(params),
      ).assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicAnnotationQueuesQueueIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['post']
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
  const mutationDefaults = getPostApiPublicAnnotationQueuesQueueIdAssignmentsMutationOptions<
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

export function getDeleteApiPublicAnnotationQueuesQueueIdAssignmentsMutationKey() {
  return ['api', '/api/public/annotation-queues/{queueId}/assignments', 'DELETE'] as const
}

export function getDeleteApiPublicAnnotationQueuesQueueIdAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicAnnotationQueuesQueueIdAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['annotation-queues'](
        toValue(params),
      ).assignments.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicAnnotationQueuesQueueIdAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['annotation-queues']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['annotation-queues']>['assignments']['delete']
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
  const mutationDefaults = getDeleteApiPublicAnnotationQueuesQueueIdAssignmentsMutationOptions<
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

export function getApiPublicIntegrationsBlobStorageQueryKey() {
  return ['api', '/api/public/integrations/blob-storage'] as const
}

export function getApiPublicIntegrationsBlobStorageQueryOptions(
  options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['get']>[0],
) {
  return {
    queryKey: getApiPublicIntegrationsBlobStorageQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.integrations['blob-storage'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicIntegrationsBlobStorage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicIntegrationsBlobStorageQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicIntegrationsBlobStorageQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.integrations['blob-storage'].get({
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

export function getPutApiPublicIntegrationsBlobStorageMutationKey() {
  return ['api', '/api/public/integrations/blob-storage', 'PUT'] as const
}

export function getPutApiPublicIntegrationsBlobStorageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[0]
      options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicIntegrationsBlobStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.integrations['blob-storage'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicIntegrationsBlobStorage<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.integrations)['blob-storage']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[0]
            options?: Parameters<(typeof client.api.public.integrations)['blob-storage']['put']>[1]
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
  const mutationDefaults = getPutApiPublicIntegrationsBlobStorageMutationOptions<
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

export function getApiPublicIntegrationsBlobStorageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.integrations)['blob-storage']>[0]>,
) {
  return ['api', '/api/public/integrations/blob-storage/{id}', toValue(params)] as const
}

export function getApiPublicIntegrationsBlobStorageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.integrations)['blob-storage']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiPublicIntegrationsBlobStorageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.integrations['blob-storage'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicIntegrationsBlobStorageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.integrations)['blob-storage']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicIntegrationsBlobStorageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.public.integrations)['blob-storage']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicIntegrationsBlobStorageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.integrations['blob-storage'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicIntegrationsBlobStorageIdMutationKey() {
  return ['api', '/api/public/integrations/blob-storage/{id}', 'DELETE'] as const
}

export function getDeleteApiPublicIntegrationsBlobStorageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.integrations)['blob-storage']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicIntegrationsBlobStorageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.integrations['blob-storage'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicIntegrationsBlobStorageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.integrations)['blob-storage']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.integrations)['blob-storage']>['delete']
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
  const mutationDefaults = getDeleteApiPublicIntegrationsBlobStorageIdMutationOptions<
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

export function getApiPublicCommentsQueryKey(
  options?: Parameters<typeof client.api.public.comments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/comments', keyArgs] as const
}

export function getApiPublicCommentsQueryOptions(
  options?: Parameters<typeof client.api.public.comments.get>[0],
) {
  return {
    queryKey: getApiPublicCommentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.comments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicComments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.comments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.comments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.comments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.comments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicCommentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.comments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicCommentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.comments.get({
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

export function getPostApiPublicCommentsMutationKey() {
  return ['api', '/api/public/comments', 'POST'] as const
}

export function getPostApiPublicCommentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.comments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.comments.post>[0]
      options?: Parameters<typeof client.api.public.comments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicComments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.comments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.comments.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.comments.post>[0]
            options?: Parameters<typeof client.api.public.comments.post>[1]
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
  const mutationDefaults = getPostApiPublicCommentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicCommentsCommentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.comments>[0]>,
) {
  return ['api', '/api/public/comments/{commentId}', toValue(params)] as const
}

export function getApiPublicCommentsCommentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.comments>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.comments>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicCommentsCommentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public
        .comments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicCommentsCommentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.comments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.comments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicCommentsCommentIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.comments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicCommentsCommentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public
          .comments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPublicDatasetItemsQueryKey(
  options?: Parameters<(typeof client.api.public)['dataset-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/dataset-items', keyArgs] as const
}

export function getApiPublicDatasetItemsQueryOptions(
  options?: Parameters<(typeof client.api.public)['dataset-items']['get']>[0],
) {
  return {
    queryKey: getApiPublicDatasetItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['dataset-items'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicDatasetItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['dataset-items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicDatasetItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public)['dataset-items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicDatasetItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['dataset-items'].get({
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

export function getPostApiPublicDatasetItemsMutationKey() {
  return ['api', '/api/public/dataset-items', 'POST'] as const
}

export function getPostApiPublicDatasetItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['dataset-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['dataset-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public)['dataset-items']['post']>[0]
      options?: Parameters<(typeof client.api.public)['dataset-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicDatasetItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['dataset-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicDatasetItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['dataset-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['dataset-items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public)['dataset-items']['post']>[0]
            options?: Parameters<(typeof client.api.public)['dataset-items']['post']>[1]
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
  const mutationDefaults = getPostApiPublicDatasetItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicDatasetItemsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['dataset-items']>[0]>,
) {
  return ['api', '/api/public/dataset-items/{id}', toValue(params)] as const
}

export function getApiPublicDatasetItemsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['dataset-items']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicDatasetItemsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['dataset-items'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicDatasetItemsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['dataset-items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicDatasetItemsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicDatasetItemsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['dataset-items'](toValue(params)).get({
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

export function getDeleteApiPublicDatasetItemsIdMutationKey() {
  return ['api', '/api/public/dataset-items/{id}', 'DELETE'] as const
}

export function getDeleteApiPublicDatasetItemsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['dataset-items']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicDatasetItemsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['dataset-items'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicDatasetItemsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['dataset-items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.api.public)['dataset-items']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['dataset-items']>['delete']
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
  const mutationDefaults = getDeleteApiPublicDatasetItemsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPublicV2DatasetsQueryKey(
  options?: Parameters<typeof client.api.public.v2.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/datasets', keyArgs] as const
}

export function getApiPublicV2DatasetsQueryOptions(
  options?: Parameters<typeof client.api.public.v2.datasets.get>[0],
) {
  return {
    queryKey: getApiPublicV2DatasetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2Datasets<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.datasets.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2DatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.v2.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV2DatasetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2.datasets.get({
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

export function getPostApiPublicV2DatasetsMutationKey() {
  return ['api', '/api/public/v2/datasets', 'POST'] as const
}

export function getPostApiPublicV2DatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.datasets.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.v2.datasets.post>[0]
      options?: Parameters<typeof client.api.public.v2.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicV2DatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.datasets.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.v2.datasets.post>[0]
            options?: Parameters<typeof client.api.public.v2.datasets.post>[1]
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
  const mutationDefaults = getPostApiPublicV2DatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicV2DatasetsDatasetNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.datasets>[0]>,
) {
  return ['api', '/api/public/v2/datasets/{datasetName}', toValue(params)] as const
}

export function getApiPublicV2DatasetsDatasetNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.datasets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.v2.datasets>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicV2DatasetsDatasetNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2
        .datasets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2DatasetsDatasetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.datasets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.datasets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2DatasetsDatasetNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.v2.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicV2DatasetsDatasetNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2
          .datasets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPublicV2EvaluationRulesQueryKey(
  options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/evaluation-rules', keyArgs] as const
}

export function getApiPublicV2EvaluationRulesQueryOptions(
  options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['get']>[0],
) {
  return {
    queryKey: getApiPublicV2EvaluationRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2['evaluation-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2EvaluationRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2EvaluationRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV2EvaluationRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2['evaluation-rules'].get({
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

export function getPostApiPublicV2EvaluationRulesMutationKey() {
  return ['api', '/api/public/v2/evaluation-rules', 'POST'] as const
}

export function getPostApiPublicV2EvaluationRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[0]
      options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicV2EvaluationRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2['evaluation-rules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicV2EvaluationRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.v2)['evaluation-rules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[0]
            options?: Parameters<(typeof client.api.public.v2)['evaluation-rules']['post']>[1]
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
  const mutationDefaults = getPostApiPublicV2EvaluationRulesMutationOptions<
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

export function getApiPublicV2EvaluationRulesEvaluationRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0]>,
) {
  return ['api', '/api/public/v2/evaluation-rules/{evaluationRuleId}', toValue(params)] as const
}

export function getApiPublicV2EvaluationRulesEvaluationRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicV2EvaluationRulesEvaluationRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2['evaluation-rules'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2EvaluationRulesEvaluationRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2EvaluationRulesEvaluationRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicV2EvaluationRulesEvaluationRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2['evaluation-rules'](toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicV2EvaluationRulesEvaluationRuleIdMutationKey() {
  return ['api', '/api/public/v2/evaluation-rules/{evaluationRuleId}', 'DELETE'] as const
}

export function getDeleteApiPublicV2EvaluationRulesEvaluationRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicV2EvaluationRulesEvaluationRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2['evaluation-rules'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicV2EvaluationRulesEvaluationRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['delete']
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
  const mutationDefaults = getDeleteApiPublicV2EvaluationRulesEvaluationRuleIdMutationOptions<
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

export function getPatchApiPublicV2EvaluationRulesEvaluationRuleIdMutationKey() {
  return ['api', '/api/public/v2/evaluation-rules/{evaluationRuleId}', 'PATCH'] as const
}

export function getPatchApiPublicV2EvaluationRulesEvaluationRuleIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicV2EvaluationRulesEvaluationRuleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2['evaluation-rules'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicV2EvaluationRulesEvaluationRuleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.v2)['evaluation-rules']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.v2)['evaluation-rules']>['patch']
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
  const mutationDefaults = getPatchApiPublicV2EvaluationRulesEvaluationRuleIdMutationOptions<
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

export function getApiPublicV2EvaluatorsQueryKey(
  options?: Parameters<typeof client.api.public.v2.evaluators.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/evaluators', keyArgs] as const
}

export function getApiPublicV2EvaluatorsQueryOptions(
  options?: Parameters<typeof client.api.public.v2.evaluators.get>[0],
) {
  return {
    queryKey: getApiPublicV2EvaluatorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2.evaluators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2Evaluators<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.evaluators.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2EvaluatorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.v2.evaluators.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV2EvaluatorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2.evaluators.get({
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

export function getPostApiPublicV2EvaluatorsMutationKey() {
  return ['api', '/api/public/v2/evaluators', 'POST'] as const
}

export function getPostApiPublicV2EvaluatorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.evaluators.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.public.v2.evaluators.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.v2.evaluators.post>[0]
      options?: Parameters<typeof client.api.public.v2.evaluators.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicV2EvaluatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2.evaluators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicV2Evaluators<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.evaluators.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.evaluators.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.v2.evaluators.post>[0]
            options?: Parameters<typeof client.api.public.v2.evaluators.post>[1]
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
  const mutationDefaults = getPostApiPublicV2EvaluatorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicV2EvaluatorsEvaluatorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
) {
  return ['api', '/api/public/v2/evaluators/{evaluatorId}', toValue(params)] as const
}

export function getApiPublicV2EvaluatorsEvaluatorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicV2EvaluatorsEvaluatorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2
        .evaluators(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2EvaluatorsEvaluatorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2EvaluatorsEvaluatorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicV2EvaluatorsEvaluatorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2
          .evaluators(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicV2EvaluatorsEvaluatorIdMutationKey() {
  return ['api', '/api/public/v2/evaluators/{evaluatorId}', 'DELETE'] as const
}

export function getDeleteApiPublicV2EvaluatorsEvaluatorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicV2EvaluatorsEvaluatorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2
        .evaluators(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicV2EvaluatorsEvaluatorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPublicV2EvaluatorsEvaluatorIdMutationOptions<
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

export function getPatchApiPublicV2EvaluatorsEvaluatorIdMutationKey() {
  return ['api', '/api/public/v2/evaluators/{evaluatorId}', 'PATCH'] as const
}

export function getPatchApiPublicV2EvaluatorsEvaluatorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicV2EvaluatorsEvaluatorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2
        .evaluators(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicV2EvaluatorsEvaluatorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['patch']>[1]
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
  const mutationDefaults = getPatchApiPublicV2EvaluatorsEvaluatorIdMutationOptions<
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

export function getApiPublicV2EvaluatorsEvaluatorIdVersionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/public/v2/evaluators/{evaluatorId}/versions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getApiPublicV2EvaluatorsEvaluatorIdVersionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicV2EvaluatorsEvaluatorIdVersionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2
        .evaluators(toValue(params))
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2EvaluatorsEvaluatorIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.evaluators>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2EvaluatorsEvaluatorIdVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.v2.evaluators>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPublicV2EvaluatorsEvaluatorIdVersionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2
          .evaluators(toValue(params))
          .versions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPublicExperimentsQueryKey(
  options: Parameters<typeof client.api.public.experiments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/experiments', keyArgs] as const
}

export function getApiPublicExperimentsQueryOptions(
  options: Parameters<typeof client.api.public.experiments.get>[0],
) {
  return {
    queryKey: getApiPublicExperimentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.experiments.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicExperiments<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.experiments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.experiments.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.experiments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.experiments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicExperimentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.public.experiments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicExperimentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.experiments.get({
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

export function getApiPublicExperimentItemsQueryKey(
  options: Parameters<(typeof client.api.public)['experiment-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/experiment-items', keyArgs] as const
}

export function getApiPublicExperimentItemsQueryOptions(
  options: Parameters<(typeof client.api.public)['experiment-items']['get']>[0],
) {
  return {
    queryKey: getApiPublicExperimentItemsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['experiment-items'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicExperimentItems<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['experiment-items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicExperimentItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.public)['experiment-items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicExperimentItemsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['experiment-items'].get({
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

export function getPostApiPublicFeedbackMutationKey() {
  return ['api', '/api/public/feedback', 'POST'] as const
}

export function getPostApiPublicFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.feedback.post>[0]
      options?: Parameters<typeof client.api.public.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.feedback.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.feedback.post>[0]
            options?: Parameters<typeof client.api.public.feedback.post>[1]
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
  const mutationDefaults = getPostApiPublicFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicHealthQueryKey() {
  return ['api', '/api/public/health'] as const
}

export function getApiPublicHealthQueryOptions(
  options?: Parameters<typeof client.api.public.health.get>[0],
) {
  return {
    queryKey: getApiPublicHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.health.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.health.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.health.get({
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

export function getApiPublicLlmConnectionsQueryKey(
  options?: Parameters<(typeof client.api.public)['llm-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/llm-connections', keyArgs] as const
}

export function getApiPublicLlmConnectionsQueryOptions(
  options?: Parameters<(typeof client.api.public)['llm-connections']['get']>[0],
) {
  return {
    queryKey: getApiPublicLlmConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['llm-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicLlmConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['llm-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicLlmConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public)['llm-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicLlmConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['llm-connections'].get({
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

export function getPutApiPublicLlmConnectionsMutationKey() {
  return ['api', '/api/public/llm-connections', 'PUT'] as const
}

export function getPutApiPublicLlmConnectionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['llm-connections']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['llm-connections']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public)['llm-connections']['put']>[0]
      options?: Parameters<(typeof client.api.public)['llm-connections']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicLlmConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['llm-connections'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicLlmConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['llm-connections']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['llm-connections']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public)['llm-connections']['put']>[0]
            options?: Parameters<(typeof client.api.public)['llm-connections']['put']>[1]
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
  const mutationDefaults = getPutApiPublicLlmConnectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPublicLlmConnectionsIdMutationKey() {
  return ['api', '/api/public/llm-connections/{id}', 'DELETE'] as const
}

export function getDeleteApiPublicLlmConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['llm-connections']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicLlmConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['llm-connections'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicLlmConnectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['llm-connections']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public)['llm-connections']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.public)['llm-connections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['llm-connections']>['delete']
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
  const mutationDefaults = getDeleteApiPublicLlmConnectionsIdMutationOptions<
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

export function getApiPublicOrganizationsLlmConnectionsQueryKey(
  options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/organizations/llm-connections', keyArgs] as const
}

export function getApiPublicOrganizationsLlmConnectionsQueryOptions(
  options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['get']>[0],
) {
  return {
    queryKey: getApiPublicOrganizationsLlmConnectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.organizations['llm-connections'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicOrganizationsLlmConnections<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicOrganizationsLlmConnectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicOrganizationsLlmConnectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.organizations['llm-connections'].get({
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

export function getPutApiPublicOrganizationsLlmConnectionsMutationKey() {
  return ['api', '/api/public/organizations/llm-connections', 'PUT'] as const
}

export function getPutApiPublicOrganizationsLlmConnectionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.organizations)['llm-connections']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[0]
      options?: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicOrganizationsLlmConnectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.organizations['llm-connections'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicOrganizationsLlmConnections<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.organizations)['llm-connections']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.organizations)['llm-connections']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public.organizations)['llm-connections']['put']>[0]
            options?: Parameters<
              (typeof client.api.public.organizations)['llm-connections']['put']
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
  const mutationDefaults = getPutApiPublicOrganizationsLlmConnectionsMutationOptions<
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

export function getDeleteApiPublicOrganizationsLlmConnectionsIdMutationKey() {
  return ['api', '/api/public/organizations/llm-connections/{id}', 'DELETE'] as const
}

export function getDeleteApiPublicOrganizationsLlmConnectionsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.public.organizations)['llm-connections']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicOrganizationsLlmConnectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.organizations['llm-connections'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicOrganizationsLlmConnectionsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api.public.organizations)['llm-connections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.organizations)['llm-connections']>['delete']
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
  const mutationDefaults = getDeleteApiPublicOrganizationsLlmConnectionsIdMutationOptions<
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

export function getApiPublicMediaMediaIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.media>[0]>,
) {
  return ['api', '/api/public/media/{mediaId}', toValue(params)] as const
}

export function getApiPublicMediaMediaIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.media>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.media>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicMediaMediaIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public
        .media(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicMediaMediaId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.media>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.media>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicMediaMediaIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.media>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicMediaMediaIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public
          .media(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiPublicMediaMediaIdMutationKey() {
  return ['api', '/api/public/media/{mediaId}', 'PATCH'] as const
}

export function getPatchApiPublicMediaMediaIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.media>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.media>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.media>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.media>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.media>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicMediaMediaIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.media(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicMediaMediaId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.media>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.media>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.media>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.media>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.media>['patch']>[1]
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
  const mutationDefaults = getPatchApiPublicMediaMediaIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostApiPublicMediaMutationKey() {
  return ['api', '/api/public/media', 'POST'] as const
}

export function getPostApiPublicMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.media.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.media.post>[0]
      options?: Parameters<typeof client.api.public.media.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.media.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.media.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.media.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.media.post>[0]
            options?: Parameters<typeof client.api.public.media.post>[1]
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
  const mutationDefaults = getPostApiPublicMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicV2MetricsQueryKey(
  options: Parameters<typeof client.api.public.v2.metrics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/metrics', keyArgs] as const
}

export function getApiPublicV2MetricsQueryOptions(
  options: Parameters<typeof client.api.public.v2.metrics.get>[0],
) {
  return {
    queryKey: getApiPublicV2MetricsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2.metrics.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2Metrics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.metrics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2MetricsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.public.v2.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV2MetricsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2.metrics.get({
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

export function getApiPublicModelsQueryKey(
  options?: Parameters<typeof client.api.public.models.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/models', keyArgs] as const
}

export function getApiPublicModelsQueryOptions(
  options?: Parameters<typeof client.api.public.models.get>[0],
) {
  return {
    queryKey: getApiPublicModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.models.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.models.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.models.get({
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

export function getPostApiPublicModelsMutationKey() {
  return ['api', '/api/public/models', 'POST'] as const
}

export function getPostApiPublicModelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.models.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.models.post>[0]
      options?: Parameters<typeof client.api.public.models.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.models.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicModels<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.models.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.models.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.models.post>[0]
            options?: Parameters<typeof client.api.public.models.post>[1]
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
  const mutationDefaults = getPostApiPublicModelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicModelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.models>[0]>,
) {
  return ['api', '/api/public/models/{id}', toValue(params)] as const
}

export function getApiPublicModelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.models>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.models>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicModelsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public
        .models(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicModelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.models>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.models>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicModelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicModelsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public
          .models(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPublicModelsIdMutationKey() {
  return ['api', '/api/public/models/{id}', 'PUT'] as const
}

export function getPutApiPublicModelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.models>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.models>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.models>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.models>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicModelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.models(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.models>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.models>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.models>['put']>[1]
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
  const mutationDefaults = getPutApiPublicModelsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPublicModelsIdMutationKey() {
  return ['api', '/api/public/models/{id}', 'DELETE'] as const
}

export function getDeleteApiPublicModelsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.models>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicModelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.models(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicModelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.models>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.models>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.models>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPublicModelsIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPublicV2ObservationsQueryKey(
  options?: Parameters<typeof client.api.public.v2.observations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/observations', keyArgs] as const
}

export function getApiPublicV2ObservationsQueryOptions(
  options?: Parameters<typeof client.api.public.v2.observations.get>[0],
) {
  return {
    queryKey: getApiPublicV2ObservationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2.observations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2Observations<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.v2.observations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.v2.observations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.observations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.observations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2ObservationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.v2.observations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV2ObservationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2.observations.get({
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

export function getPostApiPublicOtelV1TracesMutationKey() {
  return ['api', '/api/public/otel/v1/traces', 'POST'] as const
}

export function getPostApiPublicOtelV1TracesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.otel.v1.traces.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.public.otel.v1.traces.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.otel.v1.traces.post>[0]
      options?: Parameters<typeof client.api.public.otel.v1.traces.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicOtelV1TracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.otel.v1.traces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicOtelV1Traces<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.otel.v1.traces.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.otel.v1.traces.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.otel.v1.traces.post>[0]
            options?: Parameters<typeof client.api.public.otel.v1.traces.post>[1]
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
  const mutationDefaults = getPostApiPublicOtelV1TracesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicOrganizationsModelsQueryKey(
  options?: Parameters<typeof client.api.public.organizations.models.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/organizations/models', keyArgs] as const
}

export function getApiPublicOrganizationsModelsQueryOptions(
  options?: Parameters<typeof client.api.public.organizations.models.get>[0],
) {
  return {
    queryKey: getApiPublicOrganizationsModelsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.organizations.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicOrganizationsModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.organizations.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.models.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.models.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.models.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicOrganizationsModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.organizations.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicOrganizationsModelsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.organizations.models.get({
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

export function getPutApiPublicOrganizationsModelsMutationKey() {
  return ['api', '/api/public/organizations/models', 'PUT'] as const
}

export function getPutApiPublicOrganizationsModelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.models.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.models.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.organizations.models.put>[0]
      options?: Parameters<typeof client.api.public.organizations.models.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicOrganizationsModelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.organizations.models.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicOrganizationsModels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.models.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.models.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.organizations.models.put>[0]
            options?: Parameters<typeof client.api.public.organizations.models.put>[1]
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
  const mutationDefaults = getPutApiPublicOrganizationsModelsMutationOptions<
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

export function getApiPublicOrganizationsModelsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.organizations.models>[0]>,
) {
  return ['api', '/api/public/organizations/models/{id}', toValue(params)] as const
}

export function getApiPublicOrganizationsModelsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.organizations.models>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.organizations.models>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicOrganizationsModelsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.organizations
        .models(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicOrganizationsModelsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.organizations.models>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicOrganizationsModelsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.organizations.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicOrganizationsModelsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.organizations
          .models(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicOrganizationsModelsIdMutationKey() {
  return ['api', '/api/public/organizations/models/{id}', 'DELETE'] as const
}

export function getDeleteApiPublicOrganizationsModelsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.organizations.models>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.organizations.models>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.organizations.models>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.organizations.models>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.organizations.models>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicOrganizationsModelsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.organizations
        .models(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicOrganizationsModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.organizations.models>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.organizations.models>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.public.organizations.models>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.public.organizations.models>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.organizations.models>['delete']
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
  const mutationDefaults = getDeleteApiPublicOrganizationsModelsIdMutationOptions<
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

export function getApiPublicOrganizationsMembershipsQueryKey() {
  return ['api', '/api/public/organizations/memberships'] as const
}

export function getApiPublicOrganizationsMembershipsQueryOptions(
  options?: Parameters<typeof client.api.public.organizations.memberships.get>[0],
) {
  return {
    queryKey: getApiPublicOrganizationsMembershipsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.organizations.memberships.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicOrganizationsMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.memberships.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicOrganizationsMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.organizations.memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicOrganizationsMembershipsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.organizations.memberships.get({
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

export function getPutApiPublicOrganizationsMembershipsMutationKey() {
  return ['api', '/api/public/organizations/memberships', 'PUT'] as const
}

export function getPutApiPublicOrganizationsMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.memberships.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.organizations.memberships.put>[0]
      options?: Parameters<typeof client.api.public.organizations.memberships.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicOrganizationsMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.organizations.memberships.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicOrganizationsMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.memberships.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.organizations.memberships.put>[0]
            options?: Parameters<typeof client.api.public.organizations.memberships.put>[1]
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
  const mutationDefaults = getPutApiPublicOrganizationsMembershipsMutationOptions<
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

export function getDeleteApiPublicOrganizationsMembershipsMutationKey() {
  return ['api', '/api/public/organizations/memberships', 'DELETE'] as const
}

export function getDeleteApiPublicOrganizationsMembershipsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.public.organizations.memberships.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.organizations.memberships.delete>[0]
      options?: Parameters<typeof client.api.public.organizations.memberships.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicOrganizationsMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.organizations.memberships.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicOrganizationsMemberships<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.memberships.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.memberships.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.organizations.memberships.delete>[0]
            options?: Parameters<typeof client.api.public.organizations.memberships.delete>[1]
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
  const mutationDefaults = getDeleteApiPublicOrganizationsMembershipsMutationOptions<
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

export function getApiPublicProjectsProjectIdMembershipsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
) {
  return ['api', '/api/public/projects/{projectId}/memberships', toValue(params)] as const
}

export function getApiPublicProjectsProjectIdMembershipsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicProjectsProjectIdMembershipsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public
        .projects(toValue(params))
        .memberships.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicProjectsProjectIdMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicProjectsProjectIdMembershipsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicProjectsProjectIdMembershipsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public
          .projects(toValue(params))
          .memberships.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiPublicProjectsProjectIdMembershipsMutationKey() {
  return ['api', '/api/public/projects/{projectId}/memberships', 'PUT'] as const
}

export function getPutApiPublicProjectsProjectIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicProjectsProjectIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public
        .projects(toValue(params))
        .memberships.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicProjectsProjectIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.projects>['memberships']['put']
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
  const mutationDefaults = getPutApiPublicProjectsProjectIdMembershipsMutationOptions<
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

export function getDeleteApiPublicProjectsProjectIdMembershipsMutationKey() {
  return ['api', '/api/public/projects/{projectId}/memberships', 'DELETE'] as const
}

export function getDeleteApiPublicProjectsProjectIdMembershipsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.projects>['memberships']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.public.projects>['memberships']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicProjectsProjectIdMembershipsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public
        .projects(toValue(params))
        .memberships.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicProjectsProjectIdMemberships<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.public.projects>['memberships']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.public.projects>['memberships']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.projects>['memberships']['delete']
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
  const mutationDefaults = getDeleteApiPublicProjectsProjectIdMembershipsMutationOptions<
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

export function getApiPublicOrganizationsProjectsQueryKey() {
  return ['api', '/api/public/organizations/projects'] as const
}

export function getApiPublicOrganizationsProjectsQueryOptions(
  options?: Parameters<typeof client.api.public.organizations.projects.get>[0],
) {
  return {
    queryKey: getApiPublicOrganizationsProjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.organizations.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicOrganizationsProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.projects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicOrganizationsProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.organizations.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicOrganizationsProjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.organizations.projects.get({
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

export function getApiPublicOrganizationsApiKeysQueryKey() {
  return ['api', '/api/public/organizations/apiKeys'] as const
}

export function getApiPublicOrganizationsApiKeysQueryOptions(
  options?: Parameters<typeof client.api.public.organizations.apiKeys.get>[0],
) {
  return {
    queryKey: getApiPublicOrganizationsApiKeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.organizations.apiKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicOrganizationsApiKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.organizations.apiKeys.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicOrganizationsApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.organizations.apiKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicOrganizationsApiKeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.organizations.apiKeys.get({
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

export function getApiPublicProjectsQueryKey() {
  return ['api', '/api/public/projects'] as const
}

export function getApiPublicProjectsQueryOptions(
  options?: Parameters<typeof client.api.public.projects.get>[0],
) {
  return {
    queryKey: getApiPublicProjectsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicProjects<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.projects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.projects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.projects.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicProjectsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.projects.get({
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

export function getPostApiPublicProjectsMutationKey() {
  return ['api', '/api/public/projects', 'POST'] as const
}

export function getPostApiPublicProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.projects.post>[0]
      options?: Parameters<typeof client.api.public.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.projects.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.projects.post>[0]
            options?: Parameters<typeof client.api.public.projects.post>[1]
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
  const mutationDefaults = getPostApiPublicProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiPublicProjectsProjectIdMutationKey() {
  return ['api', '/api/public/projects/{projectId}', 'PUT'] as const
}

export function getPutApiPublicProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.projects>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.projects>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiPublicProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.projects(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiPublicProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.projects>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.projects>['put']>[1]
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
  const mutationDefaults = getPutApiPublicProjectsProjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiPublicProjectsProjectIdMutationKey() {
  return ['api', '/api/public/projects/{projectId}', 'DELETE'] as const
}

export function getDeleteApiPublicProjectsProjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicProjectsProjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public
        .projects(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicProjectsProjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPublicProjectsProjectIdMutationOptions<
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

export function getApiPublicProjectsProjectIdApiKeysQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
) {
  return ['api', '/api/public/projects/{projectId}/apiKeys', toValue(params)] as const
}

export function getApiPublicProjectsProjectIdApiKeysQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicProjectsProjectIdApiKeysQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public
        .projects(toValue(params))
        .apiKeys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicProjectsProjectIdApiKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicProjectsProjectIdApiKeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicProjectsProjectIdApiKeysQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public
          .projects(toValue(params))
          .apiKeys.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostApiPublicProjectsProjectIdApiKeysMutationKey() {
  return ['api', '/api/public/projects/{projectId}/apiKeys', 'POST'] as const
}

export function getPostApiPublicProjectsProjectIdApiKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicProjectsProjectIdApiKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public
        .projects(toValue(params))
        .apiKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicProjectsProjectIdApiKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.projects>['apiKeys']['post']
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
  const mutationDefaults = getPostApiPublicProjectsProjectIdApiKeysMutationOptions<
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

export function getDeleteApiPublicProjectsProjectIdApiKeysApiKeyIdMutationKey() {
  return ['api', '/api/public/projects/{projectId}/apiKeys/{apiKeyId}', 'DELETE'] as const
}

export function getDeleteApiPublicProjectsProjectIdApiKeysApiKeyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicProjectsProjectIdApiKeysApiKeyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public
        .projects(toValue(params))
        .apiKeys(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicProjectsProjectIdApiKeysApiKeyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.projects>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.projects>['apiKeys']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.projects>['apiKeys']>['delete']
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
  const mutationDefaults = getDeleteApiPublicProjectsProjectIdApiKeysApiKeyIdMutationOptions<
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

export function getPatchApiPublicV2PromptsNameVersionsVersionMutationKey() {
  return ['api', '/api/public/v2/prompts/{name}/versions/{version}', 'PATCH'] as const
}

export function getPatchApiPublicV2PromptsNameVersionsVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.prompts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.v2.prompts>['versions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicV2PromptsNameVersionsVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2
        .prompts(toValue(params))
        .versions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicV2PromptsNameVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.prompts>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.v2.prompts>['versions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.v2.prompts>['versions']>['patch']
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
  const mutationDefaults = getPatchApiPublicV2PromptsNameVersionsVersionMutationOptions<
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

export function getApiPublicV2PromptsPromptNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.prompts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/prompts/{promptName}', toValue(params), keyArgs] as const
}

export function getApiPublicV2PromptsPromptNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.prompts>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicV2PromptsPromptNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2
        .prompts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2PromptsPromptName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.prompts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2PromptsPromptNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicV2PromptsPromptNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2
          .prompts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicV2PromptsPromptNameMutationKey() {
  return ['api', '/api/public/v2/prompts/{promptName}', 'DELETE'] as const
}

export function getDeleteApiPublicV2PromptsPromptNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.prompts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicV2PromptsPromptNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2
        .prompts(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicV2PromptsPromptName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.v2.prompts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.v2.prompts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.v2.prompts>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPublicV2PromptsPromptNameMutationOptions<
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

export function getApiPublicV3PromptsQueryKey(
  options?: Parameters<typeof client.api.public.v3.prompts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v3/prompts', keyArgs] as const
}

export function getApiPublicV3PromptsQueryOptions(
  options?: Parameters<typeof client.api.public.v3.prompts.get>[0],
) {
  return {
    queryKey: getApiPublicV3PromptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v3.prompts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV3Prompts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.v3.prompts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV3PromptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.v3.prompts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV3PromptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v3.prompts.get({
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

export function getApiPublicV2PromptsQueryKey(
  options?: Parameters<typeof client.api.public.v2.prompts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v2/prompts', keyArgs] as const
}

export function getApiPublicV2PromptsQueryOptions(
  options?: Parameters<typeof client.api.public.v2.prompts.get>[0],
) {
  return {
    queryKey: getApiPublicV2PromptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v2.prompts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV2Prompts<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.prompts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV2PromptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.v2.prompts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV2PromptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v2.prompts.get({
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

export function getPostApiPublicV2PromptsMutationKey() {
  return ['api', '/api/public/v2/prompts', 'POST'] as const
}

export function getPostApiPublicV2PromptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.v2.prompts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.v2.prompts.post>[0]
      options?: Parameters<typeof client.api.public.v2.prompts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicV2PromptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.v2.prompts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicV2Prompts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v2.prompts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v2.prompts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.v2.prompts.post>[0]
            options?: Parameters<typeof client.api.public.v2.prompts.post>[1]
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
  const mutationDefaults = getPostApiPublicV2PromptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicScimServiceProviderConfigQueryKey() {
  return ['api', '/api/public/scim/ServiceProviderConfig'] as const
}

export function getApiPublicScimServiceProviderConfigQueryOptions(
  options?: Parameters<typeof client.api.public.scim.ServiceProviderConfig.get>[0],
) {
  return {
    queryKey: getApiPublicScimServiceProviderConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.scim.ServiceProviderConfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicScimServiceProviderConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.ServiceProviderConfig.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicScimServiceProviderConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.scim.ServiceProviderConfig.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicScimServiceProviderConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.scim.ServiceProviderConfig.get({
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

export function getApiPublicScimResourceTypesQueryKey() {
  return ['api', '/api/public/scim/ResourceTypes'] as const
}

export function getApiPublicScimResourceTypesQueryOptions(
  options?: Parameters<typeof client.api.public.scim.ResourceTypes.get>[0],
) {
  return {
    queryKey: getApiPublicScimResourceTypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.scim.ResourceTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicScimResourceTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.ResourceTypes.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicScimResourceTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.scim.ResourceTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicScimResourceTypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.scim.ResourceTypes.get({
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

export function getApiPublicScimSchemasQueryKey() {
  return ['api', '/api/public/scim/Schemas'] as const
}

export function getApiPublicScimSchemasQueryOptions(
  options?: Parameters<typeof client.api.public.scim.Schemas.get>[0],
) {
  return {
    queryKey: getApiPublicScimSchemasQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.scim.Schemas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicScimSchemas<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.Schemas.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicScimSchemasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.scim.Schemas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicScimSchemasQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.scim.Schemas.get({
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

export function getApiPublicScimUsersQueryKey(
  options?: Parameters<typeof client.api.public.scim.Users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/scim/Users', keyArgs] as const
}

export function getApiPublicScimUsersQueryOptions(
  options?: Parameters<typeof client.api.public.scim.Users.get>[0],
) {
  return {
    queryKey: getApiPublicScimUsersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.scim.Users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicScimUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.scim.Users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.Users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.Users.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicScimUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.scim.Users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicScimUsersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.scim.Users.get({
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

export function getPostApiPublicScimUsersMutationKey() {
  return ['api', '/api/public/scim/Users', 'POST'] as const
}

export function getPostApiPublicScimUsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.scim.Users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.scim.Users.post>[0]
      options?: Parameters<typeof client.api.public.scim.Users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicScimUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.scim.Users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicScimUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scim.Users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.scim.Users.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.scim.Users.post>[0]
            options?: Parameters<typeof client.api.public.scim.Users.post>[1]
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
  const mutationDefaults = getPostApiPublicScimUsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicScimUsersUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.scim.Users>[0]>,
) {
  return ['api', '/api/public/scim/Users/{userId}', toValue(params)] as const
}

export function getApiPublicScimUsersUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.scim.Users>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicScimUsersUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.scim
        .Users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicScimUsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.scim.Users>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicScimUsersUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicScimUsersUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.scim
          .Users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicScimUsersUserIdMutationKey() {
  return ['api', '/api/public/scim/Users/{userId}', 'DELETE'] as const
}

export function getDeleteApiPublicScimUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.scim.Users>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicScimUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.scim
        .Users(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicScimUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.scim.Users>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.scim.Users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.scim.Users>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPublicScimUsersUserIdMutationOptions<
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

export function getApiPublicScoreConfigsQueryKey(
  options?: Parameters<(typeof client.api.public)['score-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/score-configs', keyArgs] as const
}

export function getApiPublicScoreConfigsQueryOptions(
  options?: Parameters<(typeof client.api.public)['score-configs']['get']>[0],
) {
  return {
    queryKey: getApiPublicScoreConfigsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['score-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicScoreConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['score-configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicScoreConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public)['score-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicScoreConfigsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['score-configs'].get({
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

export function getPostApiPublicScoreConfigsMutationKey() {
  return ['api', '/api/public/score-configs', 'POST'] as const
}

export function getPostApiPublicScoreConfigsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['score-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public)['score-configs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public)['score-configs']['post']>[0]
      options?: Parameters<(typeof client.api.public)['score-configs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicScoreConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['score-configs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicScoreConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public)['score-configs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public)['score-configs']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public)['score-configs']['post']>[0]
            options?: Parameters<(typeof client.api.public)['score-configs']['post']>[1]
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
  const mutationDefaults = getPostApiPublicScoreConfigsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicScoreConfigsConfigIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['score-configs']>[0]>,
) {
  return ['api', '/api/public/score-configs/{configId}', toValue(params)] as const
}

export function getApiPublicScoreConfigsConfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['score-configs']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicScoreConfigsConfigIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public['score-configs'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicScoreConfigsConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['score-configs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicScoreConfigsConfigIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicScoreConfigsConfigIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public['score-configs'](toValue(params)).get({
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

export function getPatchApiPublicScoreConfigsConfigIdMutationKey() {
  return ['api', '/api/public/score-configs/{configId}', 'PATCH'] as const
}

export function getPatchApiPublicScoreConfigsConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['score-configs']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicScoreConfigsConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public['score-configs'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicScoreConfigsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public)['score-configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.public)['score-configs']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.api.public)['score-configs']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public)['score-configs']>['patch']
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
  const mutationDefaults = getPatchApiPublicScoreConfigsConfigIdMutationOptions<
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

export function getPostApiPublicScoresMutationKey() {
  return ['api', '/api/public/scores', 'POST'] as const
}

export function getPostApiPublicScoresMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scores.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.scores.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.scores.post>[0]
      options?: Parameters<typeof client.api.public.scores.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicScoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.scores.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicScores<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.scores.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.scores.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.scores.post>[0]
            options?: Parameters<typeof client.api.public.scores.post>[1]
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
  const mutationDefaults = getPostApiPublicScoresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiPublicScoresScoreIdMutationKey() {
  return ['api', '/api/public/scores/{scoreId}', 'DELETE'] as const
}

export function getDeleteApiPublicScoresScoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.scores>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.scores>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicScoresScoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.scores(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicScoresScoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.scores>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.scores>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.scores>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.scores>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPublicScoresScoreIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiPublicV3ScoresQueryKey(
  options?: Parameters<typeof client.api.public.v3.scores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/v3/scores', keyArgs] as const
}

export function getApiPublicV3ScoresQueryOptions(
  options?: Parameters<typeof client.api.public.v3.scores.get>[0],
) {
  return {
    queryKey: getApiPublicV3ScoresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.v3.scores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicV3Scores<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.v3.scores.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.v3.scores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.v3.scores.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.v3.scores.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicV3ScoresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.v3.scores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicV3ScoresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.v3.scores.get({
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

export function getApiPublicSkillsQueryKey(
  options?: Parameters<typeof client.api.public.skills.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/skills', keyArgs] as const
}

export function getApiPublicSkillsQueryOptions(
  options?: Parameters<typeof client.api.public.skills.get>[0],
) {
  return {
    queryKey: getApiPublicSkillsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.skills.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicSkills<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.skills.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.skills.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.skills.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.skills.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicSkillsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.skills.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicSkillsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.skills.get({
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

export function getPostApiPublicSkillsMutationKey() {
  return ['api', '/api/public/skills', 'POST'] as const
}

export function getPostApiPublicSkillsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.skills.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.skills.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.skills.post>[0]
      options?: Parameters<typeof client.api.public.skills.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicSkillsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.skills.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicSkills<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.skills.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.skills.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.skills.post>[0]
            options?: Parameters<typeof client.api.public.skills.post>[1]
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
  const mutationDefaults = getPostApiPublicSkillsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicSkillsSkillNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.skills>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/skills/{skillName}', toValue(params), keyArgs] as const
}

export function getApiPublicSkillsSkillNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.skills>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicSkillsSkillNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public
        .skills(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicSkillsSkillName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicSkillsSkillNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.skills>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicSkillsSkillNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public
          .skills(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchApiPublicSkillsSkillNameMutationKey() {
  return ['api', '/api/public/skills/{skillName}', 'PATCH'] as const
}

export function getPatchApiPublicSkillsSkillNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicSkillsSkillNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.skills(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicSkillsSkillName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.skills>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.skills>['patch']>[1]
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
  const mutationDefaults = getPatchApiPublicSkillsSkillNameMutationOptions<TError, TOnMutateResult>(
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

export function getApiPublicSkillsFilesContentQueryKey(
  options: Parameters<typeof client.api.public.skills.files.content.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/skills/files/content', keyArgs] as const
}

export function getApiPublicSkillsFilesContentQueryOptions(
  options: Parameters<typeof client.api.public.skills.files.content.get>[0],
) {
  return {
    queryKey: getApiPublicSkillsFilesContentQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.skills.files.content.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicSkillsFilesContent<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.skills.files.content.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicSkillsFilesContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.public.skills.files.content.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicSkillsFilesContentQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.skills.files.content.get({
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

export function getDeleteApiPublicSkillsSkillNameVersionsSkillVersionMutationKey() {
  return ['api', '/api/public/skills/{skillName}/versions/{skillVersion}', 'DELETE'] as const
}

export function getDeleteApiPublicSkillsSkillNameVersionsSkillVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.public.skills>['versions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicSkillsSkillNameVersionsSkillVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public
        .skills(toValue(params))
        .versions(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicSkillsSkillNameVersionsSkillVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.public.skills>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['delete']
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
  const mutationDefaults = getDeleteApiPublicSkillsSkillNameVersionsSkillVersionMutationOptions<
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

export function getPatchApiPublicSkillsSkillNameVersionsSkillVersionMutationKey() {
  return ['api', '/api/public/skills/{skillName}/versions/{skillVersion}', 'PATCH'] as const
}

export function getPatchApiPublicSkillsSkillNameVersionsSkillVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.public.skills>['versions']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicSkillsSkillNameVersionsSkillVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public
        .skills(toValue(params))
        .versions(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicSkillsSkillNameVersionsSkillVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.skills>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.public.skills>['versions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.public.skills>['versions']>['patch']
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
  const mutationDefaults = getPatchApiPublicSkillsSkillNameVersionsSkillVersionMutationOptions<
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

export function getDeleteApiPublicTracesTraceIdMutationKey() {
  return ['api', '/api/public/traces/{traceId}', 'DELETE'] as const
}

export function getDeleteApiPublicTracesTraceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.traces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.traces>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.traces>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicTracesTraceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.traces(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicTracesTraceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.traces>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.traces>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.traces>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.public.traces>['delete']>[1]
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
  const mutationDefaults = getDeleteApiPublicTracesTraceIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteApiPublicTracesMutationKey() {
  return ['api', '/api/public/traces', 'DELETE'] as const
}

export function getDeleteApiPublicTracesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.traces.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.public.traces.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.traces.delete>[0]
      options?: Parameters<typeof client.api.public.traces.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicTracesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.traces.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicTraces<
  TError = Exclude<Awaited<ReturnType<typeof client.api.public.traces.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.traces.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.traces.delete>[0]
            options?: Parameters<typeof client.api.public.traces.delete>[1]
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
  const mutationDefaults = getDeleteApiPublicTracesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiPublicUnstableOrganizationsBillableUnitsQueryKey(
  options: Parameters<
    (typeof client.api.public.unstable.organizations)['billable-units']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/organizations/billable-units', keyArgs] as const
}

export function getApiPublicUnstableOrganizationsBillableUnitsQueryOptions(
  options: Parameters<
    (typeof client.api.public.unstable.organizations)['billable-units']['get']
  >[0],
) {
  return {
    queryKey: getApiPublicUnstableOrganizationsBillableUnitsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable.organizations['billable-units'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableOrganizationsBillableUnits<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api.public.unstable.organizations)['billable-units']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableOrganizationsBillableUnitsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.api.public.unstable.organizations)['billable-units']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableOrganizationsBillableUnitsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable.organizations[
          'billable-units'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPublicUnstableDashboardWidgetsQueryKey(
  options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/dashboard-widgets', keyArgs] as const
}

export function getApiPublicUnstableDashboardWidgetsQueryOptions(
  options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['get']>[0],
) {
  return {
    queryKey: getApiPublicUnstableDashboardWidgetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['dashboard-widgets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableDashboardWidgets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableDashboardWidgetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableDashboardWidgetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['dashboard-widgets'].get({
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

export function getPostApiPublicUnstableDashboardWidgetsMutationKey() {
  return ['api', '/api/public/unstable/dashboard-widgets', 'POST'] as const
}

export function getPostApiPublicUnstableDashboardWidgetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[0]
      options?: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicUnstableDashboardWidgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable['dashboard-widgets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicUnstableDashboardWidgets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.public.unstable)['dashboard-widgets']['post']>[0]
            options?: Parameters<
              (typeof client.api.public.unstable)['dashboard-widgets']['post']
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
  const mutationDefaults = getPostApiPublicUnstableDashboardWidgetsMutationOptions<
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

export function getApiPublicUnstableDashboardWidgetsWidgetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0]>,
) {
  return ['api', '/api/public/unstable/dashboard-widgets/{widgetId}', toValue(params)] as const
}

export function getApiPublicUnstableDashboardWidgetsWidgetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiPublicUnstableDashboardWidgetsWidgetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['dashboard-widgets'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableDashboardWidgetsWidgetId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableDashboardWidgetsWidgetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicUnstableDashboardWidgetsWidgetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['dashboard-widgets'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicUnstableDashboardWidgetsWidgetIdMutationKey() {
  return ['api', '/api/public/unstable/dashboard-widgets/{widgetId}', 'DELETE'] as const
}

export function getDeleteApiPublicUnstableDashboardWidgetsWidgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicUnstableDashboardWidgetsWidgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable['dashboard-widgets'](
        toValue(params),
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicUnstableDashboardWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['delete']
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
  const mutationDefaults = getDeleteApiPublicUnstableDashboardWidgetsWidgetIdMutationOptions<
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

export function getPatchApiPublicUnstableDashboardWidgetsWidgetIdMutationKey() {
  return ['api', '/api/public/unstable/dashboard-widgets/{widgetId}', 'PATCH'] as const
}

export function getPatchApiPublicUnstableDashboardWidgetsWidgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicUnstableDashboardWidgetsWidgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable['dashboard-widgets'](
        toValue(params),
      ).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicUnstableDashboardWidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['dashboard-widgets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.public.unstable)['dashboard-widgets']>['patch']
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
  const mutationDefaults = getPatchApiPublicUnstableDashboardWidgetsWidgetIdMutationOptions<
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

export function getApiPublicUnstableDashboardsQueryKey(
  options?: Parameters<typeof client.api.public.unstable.dashboards.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/dashboards', keyArgs] as const
}

export function getApiPublicUnstableDashboardsQueryOptions(
  options?: Parameters<typeof client.api.public.unstable.dashboards.get>[0],
) {
  return {
    queryKey: getApiPublicUnstableDashboardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable.dashboards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableDashboards<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.unstable.dashboards.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableDashboardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.unstable.dashboards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableDashboardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable.dashboards.get({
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

export function getPostApiPublicUnstableDashboardsMutationKey() {
  return ['api', '/api/public/unstable/dashboards', 'POST'] as const
}

export function getPostApiPublicUnstableDashboardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.dashboards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.public.unstable.dashboards.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.public.unstable.dashboards.post>[0]
      options?: Parameters<typeof client.api.public.unstable.dashboards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicUnstableDashboardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable.dashboards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicUnstableDashboards<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.dashboards.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.unstable.dashboards.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.public.unstable.dashboards.post>[0]
            options?: Parameters<typeof client.api.public.unstable.dashboards.post>[1]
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
  const mutationDefaults = getPostApiPublicUnstableDashboardsMutationOptions<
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

export function getApiPublicUnstableDashboardsDashboardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
) {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}', toValue(params)] as const
}

export function getApiPublicUnstableDashboardsDashboardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicUnstableDashboardsDashboardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable
        .dashboards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableDashboardsDashboardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableDashboardsDashboardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicUnstableDashboardsDashboardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable
          .dashboards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteApiPublicUnstableDashboardsDashboardIdMutationKey() {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}', 'DELETE'] as const
}

export function getDeleteApiPublicUnstableDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicUnstableDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable
        .dashboards(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicUnstableDashboardsDashboardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['delete']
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
  const mutationDefaults = getDeleteApiPublicUnstableDashboardsDashboardIdMutationOptions<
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

export function getPatchApiPublicUnstableDashboardsDashboardIdMutationKey() {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}', 'PATCH'] as const
}

export function getPatchApiPublicUnstableDashboardsDashboardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicUnstableDashboardsDashboardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable
        .dashboards(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicUnstableDashboardsDashboardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['patch']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['patch']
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
  const mutationDefaults = getPatchApiPublicUnstableDashboardsDashboardIdMutationOptions<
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

export function getPostApiPublicUnstableDashboardsDashboardIdPlacementsMutationKey() {
  return ['api', '/api/public/unstable/dashboards/{dashboardId}/placements', 'POST'] as const
}

export function getPostApiPublicUnstableDashboardsDashboardIdPlacementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPublicUnstableDashboardsDashboardIdPlacementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable
        .dashboards(toValue(params))
        .placements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiPublicUnstableDashboardsDashboardIdPlacements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.public.unstable.dashboards>['placements']['post']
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
  const mutationDefaults = getPostApiPublicUnstableDashboardsDashboardIdPlacementsMutationOptions<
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

export function getDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationKey() {
  return [
    'api',
    '/api/public/unstable/dashboards/{dashboardId}/placements/{placementId}',
    'DELETE',
  ] as const
}

export function getDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable
        .dashboards(toValue(params))
        .placements(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.public.unstable.dashboards>['placements']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['delete']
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
  const mutationDefaults =
    getDeleteApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationOptions<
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

export function getPatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationKey() {
  return [
    'api',
    '/api/public/unstable/dashboards/{dashboardId}/placements/{placementId}',
    'PATCH',
  ] as const
}

export function getPatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.public.unstable.dashboards>['placements']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.public.unstable
        .dashboards(toValue(params))
        .placements(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.dashboards>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.api.public.unstable.dashboards>['placements']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.public.unstable.dashboards>['placements']
                >['patch']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.public.unstable.dashboards>['placements']
              >['patch']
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
  const mutationDefaults =
    getPatchApiPublicUnstableDashboardsDashboardIdPlacementsPlacementIdMutationOptions<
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

export function getApiPublicUnstableTopicFacetsQueryKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-facets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-facets', keyArgs] as const
}

export function getApiPublicUnstableTopicFacetsQueryOptions(
  options?: Parameters<(typeof client.api.public.unstable)['topic-facets']['get']>[0],
) {
  return {
    queryKey: getApiPublicUnstableTopicFacetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['topic-facets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopicFacets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-facets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicFacetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.unstable)['topic-facets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableTopicFacetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['topic-facets'].get({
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

export function getApiPublicUnstableTopicFacetsFacetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['topic-facets']>[0]>,
) {
  return ['api', '/api/public/unstable/topic-facets/{facetId}', toValue(params)] as const
}

export function getApiPublicUnstableTopicFacetsFacetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['topic-facets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicUnstableTopicFacetsFacetIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['topic-facets'](toValue(params)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopicFacetsFacetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['topic-facets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicFacetsFacetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-facets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicUnstableTopicFacetsFacetIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['topic-facets'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPublicUnstableTopicsQueryKey(
  options?: Parameters<typeof client.api.public.unstable.topics.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topics', keyArgs] as const
}

export function getApiPublicUnstableTopicsQueryOptions(
  options?: Parameters<typeof client.api.public.unstable.topics.get>[0],
) {
  return {
    queryKey: getApiPublicUnstableTopicsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopics<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.public.unstable.topics.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.public.unstable.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableTopicsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable.topics.get({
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

export function getApiPublicUnstableTopicsTopicStableIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.unstable.topics>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topics/{topicStableId}', toValue(params), keyArgs] as const
}

export function getApiPublicUnstableTopicsTopicStableIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.api.public.unstable.topics>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicUnstableTopicsTopicStableIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable
        .topics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopicsTopicStableId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.public.unstable.topics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.public.unstable.topics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicsTopicStableIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.public.unstable.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getApiPublicUnstableTopicsTopicStableIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable
          .topics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPublicUnstableTopicRulesQueryKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-rules', keyArgs] as const
}

export function getApiPublicUnstableTopicRulesQueryOptions(
  options?: Parameters<(typeof client.api.public.unstable)['topic-rules']['get']>[0],
) {
  return {
    queryKey: getApiPublicUnstableTopicRulesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['topic-rules'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopicRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-rules']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicRulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.unstable)['topic-rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableTopicRulesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['topic-rules'].get({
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

export function getApiPublicUnstableTopicRulesRuleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['topic-rules']>[0]>,
) {
  return ['api', '/api/public/unstable/topic-rules/{ruleId}', toValue(params)] as const
}

export function getApiPublicUnstableTopicRulesRuleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['topic-rules']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiPublicUnstableTopicRulesRuleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['topic-rules'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopicRulesRuleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.public.unstable)['topic-rules']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicRulesRuleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.public.unstable)['topic-rules']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiPublicUnstableTopicRulesRuleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['topic-rules'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPublicUnstableTopicSummariesQueryKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-summaries']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-summaries', keyArgs] as const
}

export function getApiPublicUnstableTopicSummariesQueryOptions(
  options?: Parameters<(typeof client.api.public.unstable)['topic-summaries']['get']>[0],
) {
  return {
    queryKey: getApiPublicUnstableTopicSummariesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['topic-summaries'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopicSummaries<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-summaries']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicSummariesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.unstable)['topic-summaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableTopicSummariesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['topic-summaries'].get({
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

export function getApiPublicUnstableTopicAssignmentsQueryKey(
  options?: Parameters<(typeof client.api.public.unstable)['topic-assignments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/public/unstable/topic-assignments', keyArgs] as const
}

export function getApiPublicUnstableTopicAssignmentsQueryOptions(
  options?: Parameters<(typeof client.api.public.unstable)['topic-assignments']['get']>[0],
) {
  return {
    queryKey: getApiPublicUnstableTopicAssignmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.public.unstable['topic-assignments'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPublicUnstableTopicAssignments<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.public.unstable)['topic-assignments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiPublicUnstableTopicAssignmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.public.unstable)['topic-assignments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPublicUnstableTopicAssignmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.public.unstable['topic-assignments'].get({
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
