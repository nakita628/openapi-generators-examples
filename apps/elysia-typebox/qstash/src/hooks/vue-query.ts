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

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2PublishDestinationMutationKey() {
  return ['v2', '/v2/publish/{destination}', 'POST'] as const
}

export function getPostV2PublishDestinationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.publish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.publish>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.publish>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.publish>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.publish>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PublishDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.publish(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PublishDestination<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.publish>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.publish>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.publish>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.publish>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.publish>['post']>[1]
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
  const mutationDefaults = getPostV2PublishDestinationMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2EnqueueQueueNameDestinationMutationKey() {
  return ['v2', '/v2/enqueue/{queueName}/{destination}', 'POST'] as const
}

export function getPostV2EnqueueQueueNameDestinationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.enqueue>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.enqueue>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EnqueueQueueNameDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .enqueue(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EnqueueQueueNameDestination<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.enqueue>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.enqueue>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v2.enqueue>>['post']>[1]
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
  const mutationDefaults = getPostV2EnqueueQueueNameDestinationMutationOptions<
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

export function getPostV2BatchMutationKey() {
  return ['v2', '/v2/batch', 'POST'] as const
}

export function getPostV2BatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.batch.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.batch.post>[0]
      options?: Parameters<typeof client.v2.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Batch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.batch.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.batch.post>[0]
            options?: Parameters<typeof client.v2.batch.post>[1]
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
  const mutationDefaults = getPostV2BatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2MessagesMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.messages>[0]>,
) {
  return ['v2', '/v2/messages/{messageId}', toValue(params)] as const
}

export function getV2MessagesMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.messages>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2MessagesMessageIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2MessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.messages>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MessagesMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2MessagesMessageIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2MessagesMessageIdMutationKey() {
  return ['v2', '/v2/messages/{messageId}', 'DELETE'] as const
}

export function getDeleteV2MessagesMessageIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.messages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2MessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.messages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2MessagesMessageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.messages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.messages>['delete']>[1]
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
  const mutationDefaults = getDeleteV2MessagesMessageIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2MessagesMessageIdRetryMutationKey() {
  return ['v2', '/v2/messages/{messageId}/retry', 'POST'] as const
}

export function getPostV2MessagesMessageIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.messages>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.messages>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2MessagesMessageIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.messages(toValue(params)).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2MessagesMessageIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.messages>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.messages>['retry']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[1]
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
  const mutationDefaults = getPostV2MessagesMessageIdRetryMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2MessagesMutationKey() {
  return ['v2', '/v2/messages', 'DELETE'] as const
}

export function getDeleteV2MessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.messages.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.messages.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.messages.delete>[0]
      options?: Parameters<typeof client.v2.messages.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2MessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.messages.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Messages<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.messages.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.messages.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.messages.delete>[0]
            options?: Parameters<typeof client.v2.messages.delete>[1]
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
  const mutationDefaults = getDeleteV2MessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BulkActionsQueryKey(
  options?: Parameters<typeof client.v2.bulkActions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bulkActions', keyArgs] as const
}

export function getV2BulkActionsQueryOptions(
  options?: Parameters<typeof client.v2.bulkActions.get>[0],
) {
  return {
    queryKey: getV2BulkActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.bulkActions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2BulkActions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.bulkActions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bulkActions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.bulkActions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.bulkActions.get>>, { error: null }>['data'],
          ReturnType<typeof getV2BulkActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.bulkActions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2BulkActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.bulkActions.get({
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

export function getV2BulkActionsActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bulkActions>[0]>,
) {
  return ['v2', '/v2/bulkActions/{actionId}', toValue(params)] as const
}

export function getV2BulkActionsActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bulkActions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.bulkActions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BulkActionsActionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .bulkActions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2BulkActionsActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bulkActions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bulkActions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bulkActions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.bulkActions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.bulkActions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BulkActionsActionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.bulkActions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2BulkActionsActionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .bulkActions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2QueuesQueryKey() {
  return ['v2', '/v2/queues'] as const
}

export function getV2QueuesQueryOptions(options?: Parameters<typeof client.v2.queues.get>[0]) {
  return {
    queryKey: getV2QueuesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Queues<
  TData = Extract<Awaited<ReturnType<typeof client.v2.queues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.queues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.queues.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.queues.get>>, { error: null }>['data'],
          ReturnType<typeof getV2QueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.queues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2QueuesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.queues.get({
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

export function getPostV2QueuesMutationKey() {
  return ['v2', '/v2/queues', 'POST'] as const
}

export function getPostV2QueuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.queues.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.queues.post>[0]
      options?: Parameters<typeof client.v2.queues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Queues<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.queues.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.queues.post>[0]
            options?: Parameters<typeof client.v2.queues.post>[1]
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
  const mutationDefaults = getPostV2QueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2QueuesQueueNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>,
) {
  return ['v2', '/v2/queues/{queueName}', toValue(params)] as const
}

export function getV2QueuesQueueNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.queues>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2QueuesQueueNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .queues(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2QueuesQueueName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.queues>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.queues>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.queues>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.queues>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2QueuesQueueNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.queues>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2QueuesQueueNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .queues(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2QueuesQueueNameMutationKey() {
  return ['v2', '/v2/queues/{queueName}', 'DELETE'] as const
}

export function getDeleteV2QueuesQueueNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.queues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.queues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.queues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.queues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2QueuesQueueNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.queues(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2QueuesQueueName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.queues>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.queues>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.queues>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.queues>['delete']>[1]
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
  const mutationDefaults = getDeleteV2QueuesQueueNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2QueuesQueueNamePauseMutationKey() {
  return ['v2', '/v2/queues/{queueName}/pause', 'POST'] as const
}

export function getPostV2QueuesQueueNamePauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.queues>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.queues>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.queues>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.queues>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QueuesQueueNamePauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.queues(toValue(params)).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2QueuesQueueNamePause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.queues>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.queues>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.queues>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.queues>['pause']['post']>[1]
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
  const mutationDefaults = getPostV2QueuesQueueNamePauseMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2QueuesQueueNameResumeMutationKey() {
  return ['v2', '/v2/queues/{queueName}/resume', 'POST'] as const
}

export function getPostV2QueuesQueueNameResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.queues>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.queues>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.queues>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.queues>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2QueuesQueueNameResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.queues(toValue(params)).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2QueuesQueueNameResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.queues>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.queues>['resume']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.queues>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.queues>['resume']['post']>[1]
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
  const mutationDefaults = getPostV2QueuesQueueNameResumeMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2SchedulesDestinationMutationKey() {
  return ['v2', '/v2/schedules/{destination}', 'POST'] as const
}

export function getPostV2SchedulesDestinationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.schedules>['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.schedules>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SchedulesDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SchedulesDestination<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.schedules>['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.schedules>['post']>[1]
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
  const mutationDefaults = getPostV2SchedulesDestinationMutationOptions<TError, TOnMutateResult>(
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

export function getV2SchedulesQueryKey() {
  return ['v2', '/v2/schedules'] as const
}

export function getV2SchedulesQueryOptions(
  options?: Parameters<typeof client.v2.schedules.get>[0],
) {
  return {
    queryKey: getV2SchedulesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Schedules<
  TData = Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SchedulesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SchedulesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.schedules.get({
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

export function getV2SchedulesScheduleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>,
) {
  return ['v2', '/v2/schedules/{scheduleId}', toValue(params)] as const
}

export function getV2SchedulesScheduleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SchedulesScheduleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .schedules(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SchedulesScheduleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SchedulesScheduleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .schedules(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2SchedulesScheduleIdMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'DELETE'] as const
}

export function getDeleteV2SchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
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
  const mutationDefaults = getDeleteV2SchedulesScheduleIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2SchedulesScheduleIdPauseMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}/pause', 'POST'] as const
}

export function getPostV2SchedulesScheduleIdPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.schedules>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.schedules>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SchedulesScheduleIdPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(toValue(params)).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SchedulesScheduleIdPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.schedules>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.schedules>['pause']['post']>[1]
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
  const mutationDefaults = getPostV2SchedulesScheduleIdPauseMutationOptions<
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

export function getPostV2SchedulesScheduleIdResumeMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}/resume', 'POST'] as const
}

export function getPostV2SchedulesScheduleIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.schedules>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.schedules>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SchedulesScheduleIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(toValue(params)).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SchedulesScheduleIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.schedules>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['resume']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.schedules>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.schedules>['resume']['post']>[1]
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
  const mutationDefaults = getPostV2SchedulesScheduleIdResumeMutationOptions<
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

export function getV2TopicsQueryKey() {
  return ['v2', '/v2/topics'] as const
}

export function getV2TopicsQueryOptions(options?: Parameters<typeof client.v2.topics.get>[0]) {
  return {
    queryKey: getV2TopicsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Topics<
  TData = Extract<Awaited<ReturnType<typeof client.v2.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.topics.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.topics.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TopicsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TopicsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.topics.get({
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

export function getV2TopicsUrlGroupNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>,
) {
  return ['v2', '/v2/topics/{urlGroupName}', toValue(params)] as const
}

export function getV2TopicsUrlGroupNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.topics>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TopicsUrlGroupNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .topics(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TopicsUrlGroupName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.topics>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.topics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.topics>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TopicsUrlGroupNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TopicsUrlGroupNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .topics(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2TopicsUrlGroupNameMutationKey() {
  return ['v2', '/v2/topics/{urlGroupName}', 'DELETE'] as const
}

export function getDeleteV2TopicsUrlGroupNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.topics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.topics>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.topics>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.topics>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2TopicsUrlGroupNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.topics(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2TopicsUrlGroupName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.topics>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.topics>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.topics>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.topics>['delete']>[1]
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
  const mutationDefaults = getDeleteV2TopicsUrlGroupNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2TopicsUrlGroupNameEndpointsMutationKey() {
  return ['v2', '/v2/topics/{urlGroupName}/endpoints', 'POST'] as const
}

export function getPostV2TopicsUrlGroupNameEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TopicsUrlGroupNameEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.topics(toValue(params)).endpoints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TopicsUrlGroupNameEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['post']>[1]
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
  const mutationDefaults = getPostV2TopicsUrlGroupNameEndpointsMutationOptions<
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

export function getDeleteV2TopicsUrlGroupNameEndpointsMutationKey() {
  return ['v2', '/v2/topics/{urlGroupName}/endpoints', 'DELETE'] as const
}

export function getDeleteV2TopicsUrlGroupNameEndpointsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2TopicsUrlGroupNameEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .topics(toValue(params))
        .endpoints.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2TopicsUrlGroupNameEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.topics>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.topics>['endpoints']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.topics>['endpoints']['delete']>[1]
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
  const mutationDefaults = getDeleteV2TopicsUrlGroupNameEndpointsMutationOptions<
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

export function getV2DlqQueryKey(options?: Parameters<typeof client.v2.dlq.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/dlq', keyArgs] as const
}

export function getV2DlqQueryOptions(options?: Parameters<typeof client.v2.dlq.get>[0]) {
  return {
    queryKey: getV2DlqQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.dlq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Dlq<
  TData = Extract<Awaited<ReturnType<typeof client.v2.dlq.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.dlq.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.dlq.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.dlq.get>>, { error: null }>['data'],
          ReturnType<typeof getV2DlqQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.dlq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DlqQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.dlq.get({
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

export function getDeleteV2DlqMutationKey() {
  return ['v2', '/v2/dlq', 'DELETE'] as const
}

export function getDeleteV2DlqMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.dlq.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.dlq.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.dlq.delete>[0]
      options?: Parameters<typeof client.v2.dlq.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DlqMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.dlq.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Dlq<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.dlq.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.dlq.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.dlq.delete>[0]
            options?: Parameters<typeof client.v2.dlq.delete>[1]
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
  const mutationDefaults = getDeleteV2DlqMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DlqDlqIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.dlq>[0]>,
) {
  return ['v2', '/v2/dlq/{dlqId}', toValue(params)] as const
}

export function getV2DlqDlqIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.dlq>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.dlq>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DlqDlqIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .dlq(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DlqDlqId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.dlq>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DlqDlqIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.dlq>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DlqDlqIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .dlq(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2DlqDlqIdMutationKey() {
  return ['v2', '/v2/dlq/{dlqId}', 'DELETE'] as const
}

export function getDeleteV2DlqDlqIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.dlq>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.dlq>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.dlq>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DlqDlqIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.dlq(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DlqDlqId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.dlq>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.dlq>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.dlq>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.dlq>['delete']>[1]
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
  const mutationDefaults = getDeleteV2DlqDlqIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2DlqRetryDlqIdMutationKey() {
  return ['v2', '/v2/dlq/retry/{dlqId}', 'POST'] as const
}

export function getPostV2DlqRetryDlqIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.dlq.retry>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.dlq.retry>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.dlq.retry>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.dlq.retry>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.dlq.retry>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DlqRetryDlqIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.dlq.retry(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DlqRetryDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.dlq.retry>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.dlq.retry>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.dlq.retry>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.dlq.retry>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.dlq.retry>['post']>[1]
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
  const mutationDefaults = getPostV2DlqRetryDlqIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2DlqRetryMutationKey() {
  return ['v2', '/v2/dlq/retry', 'POST'] as const
}

export function getPostV2DlqRetryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.dlq.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.dlq.retry.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.dlq.retry.post>[0]
      options?: Parameters<typeof client.v2.dlq.retry.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DlqRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.dlq.retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DlqRetry<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.dlq.retry.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.dlq.retry.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.dlq.retry.post>[0]
            options?: Parameters<typeof client.v2.dlq.retry.post>[1]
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
  const mutationDefaults = getPostV2DlqRetryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2FlowControlQueryKey() {
  return ['v2', '/v2/flowControl'] as const
}

export function getV2FlowControlQueryOptions(
  options?: Parameters<typeof client.v2.flowControl.get>[0],
) {
  return {
    queryKey: getV2FlowControlQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.flowControl.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2FlowControl<
  TData = Extract<Awaited<ReturnType<typeof client.v2.flowControl.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.flowControl.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.flowControl.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.flowControl.get>>, { error: null }>['data'],
          ReturnType<typeof getV2FlowControlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.flowControl.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2FlowControlQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.flowControl.get({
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

export function getV2FlowControlFlowControlKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
) {
  return ['v2', '/v2/flowControl/{flowControlKey}', toValue(params)] as const
}

export function getV2FlowControlFlowControlKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.flowControl>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2FlowControlFlowControlKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .flowControl(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2FlowControlFlowControlKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2FlowControlFlowControlKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.flowControl>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2FlowControlFlowControlKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .flowControl(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2FlowControlFlowControlKeyPauseMutationKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/pause', 'POST'] as const
}

export function getPostV2FlowControlFlowControlKeyPauseMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pause']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FlowControlFlowControlKeyPauseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.flowControl(toValue(params)).pause.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2FlowControlFlowControlKeyPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pause']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pause']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[1]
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
  const mutationDefaults = getPostV2FlowControlFlowControlKeyPauseMutationOptions<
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

export function getPostV2FlowControlFlowControlKeyResumeMutationKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/resume', 'POST'] as const
}

export function getPostV2FlowControlFlowControlKeyResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FlowControlFlowControlKeyResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .flowControl(toValue(params))
        .resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2FlowControlFlowControlKeyResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resume']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[1]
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
  const mutationDefaults = getPostV2FlowControlFlowControlKeyResumeMutationOptions<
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

export function getPostV2FlowControlFlowControlKeyPinMutationKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/pin', 'POST'] as const
}

export function getPostV2FlowControlFlowControlKeyPinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FlowControlFlowControlKeyPinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.flowControl(toValue(params)).pin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2FlowControlFlowControlKeyPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pin']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[1]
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
  const mutationDefaults = getPostV2FlowControlFlowControlKeyPinMutationOptions<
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

export function getPostV2FlowControlFlowControlKeyUnpinMutationKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/unpin', 'POST'] as const
}

export function getPostV2FlowControlFlowControlKeyUnpinMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['unpin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['unpin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FlowControlFlowControlKeyUnpinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.flowControl(toValue(params)).unpin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2FlowControlFlowControlKeyUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['unpin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['unpin']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[1]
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
  const mutationDefaults = getPostV2FlowControlFlowControlKeyUnpinMutationOptions<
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

export function getPostV2FlowControlFlowControlKeyResetRateMutationKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/resetRate', 'POST'] as const
}

export function getPostV2FlowControlFlowControlKeyResetRateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FlowControlFlowControlKeyResetRateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .flowControl(toValue(params))
        .resetRate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2FlowControlFlowControlKeyResetRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.flowControl>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[1]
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
  const mutationDefaults = getPostV2FlowControlFlowControlKeyResetRateMutationOptions<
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

export function getV2GlobalParallelismQueryKey() {
  return ['v2', '/v2/globalParallelism'] as const
}

export function getV2GlobalParallelismQueryOptions(
  options?: Parameters<typeof client.v2.globalParallelism.get>[0],
) {
  return {
    queryKey: getV2GlobalParallelismQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.globalParallelism.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2GlobalParallelism<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.globalParallelism.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.globalParallelism.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.globalParallelism.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.globalParallelism.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GlobalParallelismQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.globalParallelism.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2GlobalParallelismQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.globalParallelism.get({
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

export function getV2KeysQueryKey() {
  return ['v2', '/v2/keys'] as const
}

export function getV2KeysQueryOptions(options?: Parameters<typeof client.v2.keys.get>[0]) {
  return {
    queryKey: getV2KeysQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Keys<
  TData = Extract<Awaited<ReturnType<typeof client.v2.keys.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.keys.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.keys.get>>, { error: null }>['data'],
          ReturnType<typeof getV2KeysQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.keys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2KeysQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.keys.get({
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

export function getPostV2KeysRotateMutationKey() {
  return ['v2', '/v2/keys/rotate', 'POST'] as const
}

export function getPostV2KeysRotateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.rotate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.keys.rotate.post>[0]
      options?: Parameters<typeof client.v2.keys.rotate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2KeysRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.keys.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2KeysRotate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.rotate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.keys.rotate.post>[0]
            options?: Parameters<typeof client.v2.keys.rotate.post>[1]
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
  const mutationDefaults = getPostV2KeysRotateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LogsQueryKey(options?: Parameters<typeof client.v2.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/logs', keyArgs] as const
}

export function getV2LogsQueryOptions(options?: Parameters<typeof client.v2.logs.get>[0]) {
  return {
    queryKey: getV2LogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Logs<
  TData = Extract<Awaited<ReturnType<typeof client.v2.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getV2LogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.logs.get({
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
