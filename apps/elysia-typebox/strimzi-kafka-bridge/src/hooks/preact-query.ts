import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function usePostConsumersGroupid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.consumers>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.consumers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumersGroupidMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostConsumersGroupidInstancesNamePositionsBeginning<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumersGroupidInstancesNamePositionsBeginningMutationOptions<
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

export function usePostConsumersGroupidInstancesNamePositionsEnd<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
            ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.consumers>['instances']>['positions']['end']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumersGroupidInstancesNamePositionsEndMutationOptions<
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

export function useConsumersGroupidInstancesNameSubscription<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumersGroupidInstancesNameSubscriptionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumersGroupidInstancesNameSubscription<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['subscription']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumersGroupidInstancesNameSubscriptionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostConsumersGroupidInstancesNameSubscription<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumersGroupidInstancesNameSubscriptionMutationOptions<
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

export function useDeleteConsumersGroupidInstancesNameSubscription<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConsumersGroupidInstancesNameSubscriptionMutationOptions<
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

export function usePostConsumersGroupidInstancesNamePositions<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumersGroupidInstancesNamePositionsMutationOptions<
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

export function usePostConsumersGroupidInstancesNameAssignments<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumersGroupidInstancesNameAssignmentsMutationOptions<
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

export function useTopics<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopics<
  TData = Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.topics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.topics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.topics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTopicsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTopicsTopicname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTopicsTopicnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTopicsTopicname<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.topics>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTopicsTopicnameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostTopicsTopicname<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topics>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.topics>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTopicsTopicnameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostAdminTopics<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.topics.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.topics.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.topics.post>[0]
          options?: Parameters<typeof client.admin.topics.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminTopicsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useConsumersGroupidInstancesNameRecords<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getConsumersGroupidInstancesNameRecordsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseConsumersGroupidInstancesNameRecords<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.consumers>['instances']>['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getConsumersGroupidInstancesNameRecordsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTopicsTopicnamePartitions<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnamePartitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['partitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTopicsTopicnamePartitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTopicsTopicnamePartitions<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.topics>['partitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnamePartitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topics>['partitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTopicsTopicnamePartitionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useTopicsTopicnamePartitionsPartitionid<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnamePartitionsPartitionidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTopicsTopicnamePartitionsPartitionidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTopicsTopicnamePartitionsPartitionid<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnamePartitionsPartitionidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.topics>['partitions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTopicsTopicnamePartitionsPartitionidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostTopicsTopicnamePartitionsPartitionid<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTopicsTopicnamePartitionsPartitionidMutationOptions<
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

export function useTopicsTopicnamePartitionsPartitionidOffsets<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnamePartitionsPartitionidOffsetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTopicsTopicnamePartitionsPartitionidOffsetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTopicsTopicnamePartitionsPartitionidOffsets<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTopicsTopicnamePartitionsPartitionidOffsetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.topics>['partitions']>['offsets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTopicsTopicnamePartitionsPartitionidOffsetsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function useDeleteConsumersGroupidInstancesName<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteConsumersGroupidInstancesNameMutationOptions<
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

export function usePostConsumersGroupidInstancesNameOffsets<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostConsumersGroupidInstancesNameOffsetsMutationOptions<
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

export function useHealthy<
  TData = Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealthy<
  TData = Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.healthy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.healthy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.healthy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReady<
  TData = Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ready.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ready.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReadyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ready.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReadyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useOpenapi<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOpenapiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenapi<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openapi.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOpenapiQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useOpenapiV3<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.v3.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiV3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.v3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOpenapiV3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOpenapiV3<
  TData = Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.openapi.v3.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.openapi.v3.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOpenapiV3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.openapi.v3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOpenapiV3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
