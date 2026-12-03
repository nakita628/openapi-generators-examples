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

export function getQueuesKey() {
  return ['queues'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getQueuesQueryKey() {
  return ['queues', '/queues'] as const
}

export function getQueuesQueryOptions(options?: Parameters<typeof client.queues.get>[0]) {
  return {
    queryKey: getQueuesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueues<
  TData = Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queues.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
          ReturnType<typeof getQueuesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queues.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueuesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.queues.get({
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

export function getPostQueuesMutationKey() {
  return ['queues', '/queues', 'POST'] as const
}

export function getPostQueuesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.queues.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.queues.post>[0]
      options?: Parameters<typeof client.queues.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueues<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.queues.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.queues.post>[0]
            options?: Parameters<typeof client.queues.post>[1]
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
  const mutationDefaults = getPostQueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQueuesQueueNameMutationKey() {
  return ['queues', '/queues/{queueName}', 'DELETE'] as const
}

export function getDeleteQueuesQueueNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.queues>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.queues>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQueuesQueueNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQueuesQueueName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.queues>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.queues>['delete']>[1]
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
  const mutationDefaults = getDeleteQueuesQueueNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQueuesQueueNameConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
) {
  return ['queues', '/queues/{queueName}/config', toValue(params)] as const
}

export function getQueuesQueueNameConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesQueueNameConfigQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesQueueNameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesQueueNameConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesQueueNameConfigQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutQueuesQueueNameConfigMutationKey() {
  return ['queues', '/queues/{queueName}/config', 'PUT'] as const
}

export function getPutQueuesQueueNameConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.queues>['config']['put']>[0]
      options?: Parameters<ReturnType<typeof client.queues>['config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutQueuesQueueNameConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(toValue(params)).config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutQueuesQueueNameConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['config']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.queues>['config']['put']>[0]
            options?: Parameters<ReturnType<typeof client.queues>['config']['put']>[1]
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
  const mutationDefaults = getPutQueuesQueueNameConfigMutationOptions<TError, TOnMutateResult>(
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

export function getQueuesQueueNameDataQueueMessageIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['data']>[0]>,
) {
  return [
    'queues',
    '/queues/{queueName}/data/{queueMessageId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getQueuesQueueNameDataQueueMessageIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['data']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>['data']>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesQueueNameDataQueueMessageIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .data(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesQueueNameDataQueueMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['data']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesQueueNameDataQueueMessageIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>['data']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesQueueNameDataQueueMessageIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .data(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueuesQueueNameMessagesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues', '/queues/{queueName}/messages', toValue(params), keyArgs] as const
}

export function getQueuesQueueNameMessagesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: Parameters<ReturnType<typeof client.queues>['messages']['get']>[0],
) {
  return {
    queryKey: computed(() => getQueuesQueueNameMessagesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .queues(toValue(params))
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueuesQueueNameMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueuesQueueNameMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueuesQueueNameMessagesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .queues(toValue(params))
          .messages.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostQueuesQueueNameMessagesMutationKey() {
  return ['queues', '/queues/{queueName}/messages', 'POST'] as const
}

export function getPostQueuesQueueNameMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.queues>['messages']['post']>[0]
      options: Parameters<ReturnType<typeof client.queues>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesQueueNameMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues(toValue(params)).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesQueueNameMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.queues>['messages']['post']>[0]
            options: Parameters<ReturnType<typeof client.queues>['messages']['post']>[1]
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
  const mutationDefaults = getPostQueuesQueueNameMessagesMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteQueuesQueueNameMessagesQueueMessageIdMutationKey() {
  return ['queues', '/queues/{queueName}/messages/{queueMessageId}', 'DELETE'] as const
}

export function getDeleteQueuesQueueNameMessagesQueueMessageIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['messages']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQueuesQueueNameMessagesQueueMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .queues(toValue(params))
        .messages(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQueuesQueueNameMessagesQueueMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.queues>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.queues>['messages']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.queues>['messages']>['delete']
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
  const mutationDefaults = getDeleteQueuesQueueNameMessagesQueueMessageIdMutationOptions<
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

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions(options?: Parameters<typeof client.status.get>[0]) {
  return {
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          ReturnType<typeof getStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.status.get({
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
