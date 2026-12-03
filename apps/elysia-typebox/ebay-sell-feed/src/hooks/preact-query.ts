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

export function getCustomerServiceMetricTaskKey() {
  return ['customer_service_metric_task'] as const
}

export function getInventoryTaskKey() {
  return ['inventory_task'] as const
}

export function getOrderTaskKey() {
  return ['order_task'] as const
}

export function getScheduleKey() {
  return ['schedule'] as const
}

export function getScheduleTemplateKey() {
  return ['schedule_template'] as const
}

export function getTaskKey() {
  return ['task'] as const
}

export function getCustomerServiceMetricTaskQueryKey(
  options?: Parameters<typeof client.customer_service_metric_task.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['customer_service_metric_task', '/customer_service_metric_task', keyArgs] as const
}

export function getCustomerServiceMetricTaskQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customer_service_metric_task.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.customer_service_metric_task.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerServiceMetricTaskQueryKey>
  >({
    queryKey: getCustomerServiceMetricTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.customer_service_metric_task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCustomerServiceMetricTask<
  TData = Extract<
    Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customer_service_metric_task.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerServiceMetricTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customer_service_metric_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCustomerServiceMetricTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCustomerServiceMetricTask<
  TData = Extract<
    Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.customer_service_metric_task.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerServiceMetricTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customer_service_metric_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCustomerServiceMetricTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCustomerServiceMetricTaskMutationKey() {
  return ['customer_service_metric_task', '/customer_service_metric_task', 'POST'] as const
}

export function getPostCustomerServiceMetricTaskMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.customer_service_metric_task.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.customer_service_metric_task.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.customer_service_metric_task.post>[0]
      options: Parameters<typeof client.customer_service_metric_task.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCustomerServiceMetricTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.customer_service_metric_task.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCustomerServiceMetricTask<
  TError = Exclude<
    Awaited<ReturnType<typeof client.customer_service_metric_task.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.customer_service_metric_task.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.customer_service_metric_task.post>[0]
          options: Parameters<typeof client.customer_service_metric_task.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCustomerServiceMetricTaskMutationOptions<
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

export function getCustomerServiceMetricTaskTaskIdQueryKey(
  params: Parameters<typeof client.customer_service_metric_task>[0],
) {
  return [
    'customer_service_metric_task',
    '/customer_service_metric_task/{task_id}',
    params,
  ] as const
}

export function getCustomerServiceMetricTaskTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customer_service_metric_task>[0],
  options?: Parameters<ReturnType<typeof client.customer_service_metric_task>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCustomerServiceMetricTaskTaskIdQueryKey>
  >({
    queryKey: getCustomerServiceMetricTaskTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .customer_service_metric_task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCustomerServiceMetricTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customer_service_metric_task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerServiceMetricTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customer_service_metric_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCustomerServiceMetricTaskTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCustomerServiceMetricTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.customer_service_metric_task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCustomerServiceMetricTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.customer_service_metric_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCustomerServiceMetricTaskTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInventoryTaskQueryKey(
  options?: Parameters<typeof client.inventory_task.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['inventory_task', '/inventory_task', keyArgs] as const
}

export function getInventoryTaskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_task.get>>['error'], null>,
>(options?: Parameters<typeof client.inventory_task.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInventoryTaskQueryKey>
  >({
    queryKey: getInventoryTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.inventory_task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInventoryTask<
  TData = Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInventoryTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inventory_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInventoryTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInventoryTask<
  TData = Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInventoryTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inventory_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInventoryTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostInventoryTaskMutationKey() {
  return ['inventory_task', '/inventory_task', 'POST'] as const
}

export function getPostInventoryTaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_task.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.inventory_task.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.inventory_task.post>[0]
      options?: Parameters<typeof client.inventory_task.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInventoryTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.inventory_task.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInventoryTask<
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_task.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.inventory_task.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.inventory_task.post>[0]
          options?: Parameters<typeof client.inventory_task.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInventoryTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInventoryTaskTaskIdQueryKey(
  params: Parameters<typeof client.inventory_task>[0],
) {
  return ['inventory_task', '/inventory_task/{task_id}', params] as const
}

export function getInventoryTaskTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inventory_task>[0],
  options?: Parameters<ReturnType<typeof client.inventory_task>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInventoryTaskTaskIdQueryKey>
  >({
    queryKey: getInventoryTaskTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .inventory_task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInventoryTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inventory_task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInventoryTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inventory_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getInventoryTaskTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInventoryTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.inventory_task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInventoryTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.inventory_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getInventoryTaskTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getOrderTaskQueryKey(options?: Parameters<typeof client.order_task.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order_task', '/order_task', keyArgs] as const
}

export function getOrderTaskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_task.get>>['error'], null>,
>(options?: Parameters<typeof client.order_task.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getOrderTaskQueryKey>
  >({
    queryKey: getOrderTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.order_task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOrderTask<
  TData = Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrderTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrderTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrderTask<
  TData = Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getOrderTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrderTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostOrderTaskMutationKey() {
  return ['order_task', '/order_task', 'POST'] as const
}

export function getPostOrderTaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.order_task.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.order_task.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.order_task.post>[0]
      options?: Parameters<typeof client.order_task.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrderTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.order_task.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrderTask<
  TError = Exclude<Awaited<ReturnType<typeof client.order_task.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.order_task.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.order_task.post>[0]
          options?: Parameters<typeof client.order_task.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOrderTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOrderTaskTaskIdQueryKey(params: Parameters<typeof client.order_task>[0]) {
  return ['order_task', '/order_task/{task_id}', params] as const
}

export function getOrderTaskTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order_task>[0],
  options?: Parameters<ReturnType<typeof client.order_task>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOrderTaskTaskIdQueryKey>
  >({
    queryKey: getOrderTaskTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .order_task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useOrderTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order_task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOrderTaskTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOrderTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.order_task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOrderTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOrderTaskTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScheduleQueryKey(options: Parameters<typeof client.schedule.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule', keyArgs] as const
}

export function getScheduleQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(options: Parameters<typeof client.schedule.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleQueryKey>
  >({
    queryKey: getScheduleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedule.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSchedule<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSchedule<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getScheduleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostScheduleMutationKey() {
  return ['schedule', '/schedule', 'POST'] as const
}

export function getPostScheduleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.schedule.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.schedule.post>[0]
      options?: Parameters<typeof client.schedule.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSchedule<
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.schedule.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.schedule.post>[0]
          options?: Parameters<typeof client.schedule.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScheduleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScheduleScheduleIdQueryKey(params: Parameters<typeof client.schedule>[0]) {
  return ['schedule', '/schedule/{schedule_id}', params] as const
}

export function getScheduleScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: Parameters<ReturnType<typeof client.schedule>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleScheduleIdQueryKey>
  >({
    queryKey: getScheduleScheduleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schedule(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScheduleScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScheduleScheduleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScheduleScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScheduleScheduleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutScheduleScheduleIdMutationKey() {
  return ['schedule', '/schedule/{schedule_id}', 'PUT'] as const
}

export function getPutScheduleScheduleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schedule>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.schedule>['put']>[0]
      options?: Parameters<ReturnType<typeof client.schedule>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScheduleScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScheduleScheduleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.schedule>['put']>[0]
          options?: Parameters<ReturnType<typeof client.schedule>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScheduleScheduleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteScheduleScheduleIdMutationKey() {
  return ['schedule', '/schedule/{schedule_id}', 'DELETE'] as const
}

export function getDeleteScheduleScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.schedule>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.schedule>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.schedule>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScheduleScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.schedule(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScheduleScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.schedule>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.schedule>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScheduleScheduleIdMutationOptions<TError, TOnMutateResult>(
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

export function getScheduleScheduleIdDownloadResultFileQueryKey(
  params: Parameters<typeof client.schedule>[0],
) {
  return ['schedule', '/schedule/{schedule_id}/download_result_file', params] as const
}

export function getScheduleScheduleIdDownloadResultFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: Parameters<ReturnType<typeof client.schedule>['download_result_file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleScheduleIdDownloadResultFileQueryKey>
  >({
    queryKey: getScheduleScheduleIdDownloadResultFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schedule(params)
        .download_result_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScheduleScheduleIdDownloadResultFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleScheduleIdDownloadResultFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['download_result_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScheduleScheduleIdDownloadResultFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScheduleScheduleIdDownloadResultFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedule>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleScheduleIdDownloadResultFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['download_result_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScheduleScheduleIdDownloadResultFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getScheduleTemplateQueryKey(
  options: Parameters<typeof client.schedule_template.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule_template', '/schedule_template', keyArgs] as const
}

export function getScheduleTemplateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedule_template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule_template.get>>['error'], null>,
>(options: Parameters<typeof client.schedule_template.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.schedule_template.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleTemplateQueryKey>
  >({
    queryKey: getScheduleTemplateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.schedule_template.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScheduleTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedule_template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule_template.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedule_template.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule_template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getScheduleTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScheduleTemplate<
  TData = Extract<
    Awaited<ReturnType<typeof client.schedule_template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule_template.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.schedule_template.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleTemplateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule_template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getScheduleTemplateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScheduleTemplateScheduleTemplateIdQueryKey(
  params: Parameters<typeof client.schedule_template>[0],
) {
  return ['schedule_template', '/schedule_template/{schedule_template_id}', params] as const
}

export function getScheduleTemplateScheduleTemplateIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedule_template>[0],
  options?: Parameters<ReturnType<typeof client.schedule_template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScheduleTemplateScheduleTemplateIdQueryKey>
  >({
    queryKey: getScheduleTemplateScheduleTemplateIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .schedule_template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScheduleTemplateScheduleTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedule_template>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleTemplateScheduleTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule_template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScheduleTemplateScheduleTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScheduleTemplateScheduleTemplateId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.schedule_template>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScheduleTemplateScheduleTemplateIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule_template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScheduleTemplateScheduleTemplateIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTaskQueryKey(options?: Parameters<typeof client.task.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task', '/task', keyArgs] as const
}

export function getTaskQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task.get>>['error'], null>,
>(options?: Parameters<typeof client.task.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskQueryKey>
  >({
    queryKey: getTaskQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTask<
  TData = Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTask<
  TData = Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTaskQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTaskMutationKey() {
  return ['task', '/task', 'POST'] as const
}

export function getPostTaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.task.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.task.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.task.post>[0]
      options?: Parameters<typeof client.task.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTask<
  TError = Exclude<Awaited<ReturnType<typeof client.task.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.task.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.task.post>[0]
          options?: Parameters<typeof client.task.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTaskTaskIdQueryKey(params: Parameters<typeof client.task>[0]) {
  return ['task', '/task/{task_id}', params] as const
}

export function getTaskTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.task>[0],
  options?: Parameters<ReturnType<typeof client.task>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.task>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTaskTaskIdQueryKey>
  >({
    queryKey: getTaskTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTaskTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTaskTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTaskTaskIdDownloadInputFileQueryKey(params: Parameters<typeof client.task>[0]) {
  return ['task', '/task/{task_id}/download_input_file', params] as const
}

export function getTaskTaskIdDownloadInputFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task>[0],
  options?: Parameters<ReturnType<typeof client.task>['download_input_file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskTaskIdDownloadInputFileQueryKey>
  >({
    queryKey: getTaskTaskIdDownloadInputFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task(params)
        .download_input_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskTaskIdDownloadInputFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTaskIdDownloadInputFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task>['download_input_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskTaskIdDownloadInputFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskTaskIdDownloadInputFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTaskIdDownloadInputFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task>['download_input_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskTaskIdDownloadInputFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTaskTaskIdDownloadResultFileQueryKey(params: Parameters<typeof client.task>[0]) {
  return ['task', '/task/{task_id}/download_result_file', params] as const
}

export function getTaskTaskIdDownloadResultFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task>[0],
  options?: Parameters<ReturnType<typeof client.task>['download_result_file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTaskTaskIdDownloadResultFileQueryKey>
  >({
    queryKey: getTaskTaskIdDownloadResultFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .task(params)
        .download_result_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTaskTaskIdDownloadResultFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTaskIdDownloadResultFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task>['download_result_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTaskTaskIdDownloadResultFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTaskTaskIdDownloadResultFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.task>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTaskTaskIdDownloadResultFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task>['download_result_file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTaskTaskIdDownloadResultFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTaskTaskIdUploadFileMutationKey() {
  return ['task', '/task/{task_id}/upload_file', 'POST'] as const
}

export function getPostTaskTaskIdUploadFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['upload_file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.task>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.task>['upload_file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.task>['upload_file']['post']>[0]
      options?: Parameters<ReturnType<typeof client.task>['upload_file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTaskTaskIdUploadFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.task(params).upload_file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTaskTaskIdUploadFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['upload_file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.task>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.task>['upload_file']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.task>['upload_file']['post']>[0]
          options?: Parameters<ReturnType<typeof client.task>['upload_file']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTaskTaskIdUploadFileMutationOptions<TError, TOnMutateResult>(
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
