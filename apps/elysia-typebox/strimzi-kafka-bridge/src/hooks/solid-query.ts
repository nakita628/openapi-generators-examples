import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAdminKey() {
  return ['admin'] as const
}

export function getConsumersKey() {
  return ['consumers'] as const
}

export function getHealthyKey() {
  return ['healthy'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getOpenapiKey() {
  return ['openapi'] as const
}

export function getReadyKey() {
  return ['ready'] as const
}

export function getTopicsKey() {
  return ['topics'] as const
}

export function getPostConsumersGroupidMutationKey() {
  return ['consumers', '/consumers/{groupid}', 'POST'] as const
}

export function getPostConsumersGroupidMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.consumers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
      options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersGroupidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.consumers(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersGroupid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.consumers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.consumers>['post']>[1]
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
    const mutationDefaults = getPostConsumersGroupidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostConsumersGroupidInstancesNamePositionsBeginningMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/positions/beginning', 'POST'] as const
}

export function getPostConsumersGroupidInstancesNamePositionsBeginningMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.consumers>['instances']
        >['positions']['beginning']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.consumers>['instances']
          >['positions']['beginning']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.consumers>['instances']
        >['positions']['beginning']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.consumers>['instances']
        >['positions']['beginning']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersGroupidInstancesNamePositionsBeginningMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .positions.beginning.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersGroupidInstancesNamePositionsBeginning<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.consumers>['instances']
        >['positions']['beginning']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['instances']
                >['positions']['beginning']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['instances']
              >['positions']['beginning']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['instances']
              >['positions']['beginning']['post']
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
    const mutationDefaults = getPostConsumersGroupidInstancesNamePositionsBeginningMutationOptions<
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

export function getPostConsumersGroupidInstancesNamePositionsEndMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/positions/end', 'POST'] as const
}

export function getPostConsumersGroupidInstancesNamePositionsEndMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersGroupidInstancesNamePositionsEndMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .positions.end.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersGroupidInstancesNamePositionsEnd<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['instances']
                >['positions']['end']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['instances']
              >['positions']['end']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.consumers>['instances']
              >['positions']['end']['post']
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
    const mutationDefaults = getPostConsumersGroupidInstancesNamePositionsEndMutationOptions<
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

export function getConsumersGroupidInstancesNameSubscriptionQueryKey(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return [
    'consumers',
    '/consumers/{groupid}/instances/{name}/subscription',
    params,
    params2,
  ] as const
}

export function getConsumersGroupidInstancesNameSubscriptionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumersGroupidInstancesNameSubscriptionQueryKey>
  >({
    queryKey: getConsumersGroupidInstancesNameSubscriptionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .subscription.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConsumersGroupidInstancesNameSubscription<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConsumersGroupidInstancesNameSubscriptionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConsumersGroupidInstancesNameSubscriptionQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostConsumersGroupidInstancesNameSubscriptionMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/subscription', 'POST'] as const
}

export function getPostConsumersGroupidInstancesNameSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersGroupidInstancesNameSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .subscription.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersGroupidInstancesNameSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['post']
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
    const mutationDefaults = getPostConsumersGroupidInstancesNameSubscriptionMutationOptions<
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

export function getDeleteConsumersGroupidInstancesNameSubscriptionMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/subscription', 'DELETE'] as const
}

export function getDeleteConsumersGroupidInstancesNameSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConsumersGroupidInstancesNameSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .subscription.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteConsumersGroupidInstancesNameSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.consumers>['instances']
                >['subscription']['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['delete']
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
    const mutationDefaults = getDeleteConsumersGroupidInstancesNameSubscriptionMutationOptions<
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

export function getPostConsumersGroupidInstancesNamePositionsMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/positions', 'POST'] as const
}

export function getPostConsumersGroupidInstancesNamePositionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersGroupidInstancesNamePositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .positions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersGroupidInstancesNamePositions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['post']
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
    const mutationDefaults = getPostConsumersGroupidInstancesNamePositionsMutationOptions<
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

export function getPostConsumersGroupidInstancesNameAssignmentsMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/assignments', 'POST'] as const
}

export function getPostConsumersGroupidInstancesNameAssignmentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersGroupidInstancesNameAssignmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .assignments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersGroupidInstancesNameAssignments<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['assignments']['post']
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
    const mutationDefaults = getPostConsumersGroupidInstancesNameAssignmentsMutationOptions<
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

export function getTopicsQueryKey() {
  return ['topics', '/topics'] as const
}

export function getTopicsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(options?: Parameters<typeof client.topics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopicsQueryKey>
  >({
    queryKey: getTopicsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.topics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTopics<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTopicsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopicsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTopicsTopicnameQueryKey(params: Parameters<typeof client.topics>[0]) {
  return ['topics', '/topics/{topicname}', params] as const
}

export function getTopicsTopicnameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: Parameters<ReturnType<typeof client.topics>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopicsTopicnameQueryKey>
  >({
    queryKey: getTopicsTopicnameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .topics(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTopicsTopicname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.topics>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTopicsTopicnameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopicsTopicnameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostTopicsTopicnameMutationKey() {
  return ['topics', '/topics/{topicname}', 'POST'] as const
}

export function getPostTopicsTopicnameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.topics>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.topics>['post']>[0]
      options?: Parameters<ReturnType<typeof client.topics>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTopicsTopicnameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.topics(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTopicsTopicname<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.topics>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.topics>['post']>[0]
            options?: Parameters<ReturnType<typeof client.topics>['post']>[1]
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
    const mutationDefaults = getPostTopicsTopicnameMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAdminTopicsMutationKey() {
  return ['admin', '/admin/topics', 'POST'] as const
}

export function getPostAdminTopicsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.topics.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.topics.post>[0]
      options?: Parameters<typeof client.admin.topics.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminTopicsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.topics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAdminTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.admin.topics.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.admin.topics.post>[0]
            options?: Parameters<typeof client.admin.topics.post>[1]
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
    const mutationDefaults = getPostAdminTopicsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getConsumersGroupidInstancesNameRecordsQueryKey(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return ['consumers', '/consumers/{groupid}/instances/{name}/records', params, params2] as const
}

export function getConsumersGroupidInstancesNameRecordsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getConsumersGroupidInstancesNameRecordsQueryKey>
  >({
    queryKey: getConsumersGroupidInstancesNameRecordsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createConsumersGroupidInstancesNameRecords<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getConsumersGroupidInstancesNameRecordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getConsumersGroupidInstancesNameRecordsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getTopicsTopicnamePartitionsQueryKey(params: Parameters<typeof client.topics>[0]) {
  return ['topics', '/topics/{topicname}/partitions', params] as const
}

export function getTopicsTopicnamePartitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  options?: Parameters<ReturnType<typeof client.topics>['partitions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTopicsTopicnamePartitionsQueryKey>
  >({
    queryKey: getTopicsTopicnamePartitionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .topics(params)
        .partitions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTopicsTopicnamePartitions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.topics>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTopicsTopicnamePartitionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['partitions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTopicsTopicnamePartitionsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTopicsTopicnamePartitionsPartitionidQueryKey(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
) {
  return ['topics', '/topics/{topicname}/partitions/{partitionid}', params, params2] as const
}

export function getTopicsTopicnamePartitionsPartitionidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTopicsTopicnamePartitionsPartitionidQueryKey>
  >({
    queryKey: getTopicsTopicnamePartitionsPartitionidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .topics(params)
        .partitions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTopicsTopicnamePartitionsPartitionid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.topics>[0],
  params2: () => Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTopicsTopicnamePartitionsPartitionidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTopicsTopicnamePartitionsPartitionidQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostTopicsTopicnamePartitionsPartitionidMutationKey() {
  return ['topics', '/topics/{topicname}/partitions/{partitionid}', 'POST'] as const
}

export function getPostTopicsTopicnamePartitionsPartitionidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTopicsTopicnamePartitionsPartitionidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.topics(params).partitions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTopicsTopicnamePartitionsPartitionid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.topics>[0],
  params2: () => Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.topics>['partitions']>['post']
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
    const mutationDefaults = getPostTopicsTopicnamePartitionsPartitionidMutationOptions<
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

export function getTopicsTopicnamePartitionsPartitionidOffsetsQueryKey(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
) {
  return [
    'topics',
    '/topics/{topicname}/partitions/{partitionid}/offsets',
    params,
    params2,
  ] as const
}

export function getTopicsTopicnamePartitionsPartitionidOffsetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.topics>[0],
  params2: Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTopicsTopicnamePartitionsPartitionidOffsetsQueryKey>
  >({
    queryKey: getTopicsTopicnamePartitionsPartitionidOffsetsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .topics(params)
        .partitions(params2)
        .offsets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTopicsTopicnamePartitionsPartitionidOffsets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.topics>[0],
  params2: () => Parameters<ReturnType<typeof client.topics>['partitions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTopicsTopicnamePartitionsPartitionidOffsetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTopicsTopicnamePartitionsPartitionidOffsetsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteConsumersGroupidInstancesNameMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}', 'DELETE'] as const
}

export function getDeleteConsumersGroupidInstancesNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteConsumersGroupidInstancesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteConsumersGroupidInstancesName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['delete']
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
    const mutationDefaults = getDeleteConsumersGroupidInstancesNameMutationOptions<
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

export function getPostConsumersGroupidInstancesNameOffsetsMutationKey() {
  return ['consumers', '/consumers/{groupid}/instances/{name}/offsets', 'POST'] as const
}

export function getPostConsumersGroupidInstancesNameOffsetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  params2: Parameters<ReturnType<typeof client.consumers>['instances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostConsumersGroupidInstancesNameOffsetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .consumers(params)
        .instances(params2)
        .offsets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostConsumersGroupidInstancesNameOffsets<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.consumers>[0],
  params2: () => Parameters<ReturnType<typeof client.consumers>['instances']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.consumers>['instances']>['offsets']['post']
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
    const mutationDefaults = getPostConsumersGroupidInstancesNameOffsetsMutationOptions<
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

export function getHealthyQueryKey() {
  return ['healthy', '/healthy'] as const
}

export function getHealthyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthy.get>>['error'], null>,
>(options?: Parameters<typeof client.healthy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthyQueryKey>
  >({
    queryKey: getHealthyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.healthy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealthy<
  TData = Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthy.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthy.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getReadyQueryKey() {
  return ['ready', '/ready'] as const
}

export function getReadyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(options?: Parameters<typeof client.ready.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReadyQueryKey>
  >({
    queryKey: getReadyQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ready.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReadyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReadyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOpenapiQueryKey() {
  return ['openapi', '/openapi'] as const
}

export function getOpenapiQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(options?: Parameters<typeof client.openapi.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiQueryKey>
  >({
    queryKey: getOpenapiQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.openapi.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapi<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOpenapiV3QueryKey() {
  return ['openapi', '/openapi/v3'] as const
}

export function getOpenapiV3QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.v3.get>>['error'], null>,
>(options?: Parameters<typeof client.openapi.v3.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOpenapiV3QueryKey>
  >({
    queryKey: getOpenapiV3QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.openapi.v3.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOpenapiV3<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.v3.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getOpenapiV3QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.v3.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getOpenapiV3QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
