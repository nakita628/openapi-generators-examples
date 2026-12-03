import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getQueuesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queues.get>>['error'], null>,
>(options?: Parameters<typeof client.queues.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueryKey>
  >({
    queryKey: getQueuesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.queues.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createQueues<
  TData = Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.queues.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.queues.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.queues.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getQueuesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostQueues<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.queues.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.queues.post>[0]
            options?: Parameters<typeof client.queues.post>[1]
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
    const mutationDefaults = getPostQueuesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteQueuesQueueNameMutationKey() {
  return ['queues', '/queues/{queueName}', 'DELETE'] as const
}

export function getDeleteQueuesQueueNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.queues>[0]) {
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
      const { data, error } = await client.queues(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteQueuesQueueName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.queues>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteQueuesQueueNameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQueuesQueueNameConfigQueryKey(params: Parameters<typeof client.queues>[0]) {
  return ['queues', '/queues/{queueName}/config', params] as const
}

export function getQueuesQueueNameConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueueNameConfigQueryKey>
  >({
    queryKey: getQueuesQueueNameConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesQueueNameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueueNameConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['config']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueuesQueueNameConfigQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.queues>[0]) {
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
      const { data, error } = await client.queues(params).config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutQueuesQueueNameConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutQueuesQueueNameConfigMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getQueuesQueueNameDataQueueMessageIdQueryKey(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['data']>[0],
) {
  return ['queues', '/queues/{queueName}/data/{queueMessageId}', params, params2] as const
}

export function getQueuesQueueNameDataQueueMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['data']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.queues>['data']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueueNameDataQueueMessageIdQueryKey>
  >({
    queryKey: getQueuesQueueNameDataQueueMessageIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .data(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesQueueNameDataQueueMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queues>[0],
  params2: () => Parameters<ReturnType<typeof client.queues>['data']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.queues>['data']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueueNameDataQueueMessageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.queues>['data']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueuesQueueNameDataQueueMessageIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getQueuesQueueNameMessagesQueryKey(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['messages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['queues', '/queues/{queueName}/messages', params, keyArgs] as const
}

export function getQueuesQueueNameMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.queues>[0],
  options?: Parameters<ReturnType<typeof client.queues>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getQueuesQueueNameMessagesQueryKey>
  >({
    queryKey: getQueuesQueueNameMessagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .queues(params)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createQueuesQueueNameMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getQueuesQueueNameMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.queues>['messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getQueuesQueueNameMessagesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.queues>[0]) {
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
      const { data, error } = await client.queues(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostQueuesQueueNameMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.queues>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queues>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueuesQueueNameMessagesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.queues>[0],
  params2: Parameters<ReturnType<typeof client.queues>['messages']>[0],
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
      const { data, error } = await client.queues(params).messages(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteQueuesQueueNameMessagesQueueMessageId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.queues>['messages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.queues>[0],
  params2: () => Parameters<ReturnType<typeof client.queues>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteQueuesQueueNameMessagesQueueMessageIdMutationOptions<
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

export function getStatusQueryKey() {
  return ['status', '/status'] as const
}

export function getStatusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(options?: Parameters<typeof client.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusQueryKey>
  >({
    queryKey: getStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatus<
  TData = Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.status.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
