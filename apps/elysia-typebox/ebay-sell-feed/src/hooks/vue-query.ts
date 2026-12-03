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

export function getCustomerServiceMetricTaskQueryOptions(
  options?: Parameters<typeof client.customer_service_metric_task.get>[0],
) {
  return {
    queryKey: getCustomerServiceMetricTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.customer_service_metric_task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.customer_service_metric_task.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomerServiceMetricTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.customer_service_metric_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCustomerServiceMetricTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.customer_service_metric_task.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customer_service_metric_task>[0]>,
) {
  return [
    'customer_service_metric_task',
    '/customer_service_metric_task/{task_id}',
    toValue(params),
  ] as const
}

export function getCustomerServiceMetricTaskTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.customer_service_metric_task>[0]>,
  options?: Parameters<ReturnType<typeof client.customer_service_metric_task>['get']>[0],
) {
  return {
    queryKey: computed(() => getCustomerServiceMetricTaskTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .customer_service_metric_task(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.customer_service_metric_task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.customer_service_metric_task>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCustomerServiceMetricTaskTaskIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCustomerServiceMetricTaskTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .customer_service_metric_task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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

export function getInventoryTaskQueryOptions(
  options?: Parameters<typeof client.inventory_task.get>[0],
) {
  return {
    queryKey: getInventoryTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.inventory_task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInventoryTask<
  TData = Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.inventory_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.inventory_task.get>>, { error: null }>['data'],
          ReturnType<typeof getInventoryTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.inventory_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInventoryTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.inventory_task.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.inventory_task.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.inventory_task.post>[0]
            options?: Parameters<typeof client.inventory_task.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.inventory_task>[0]>,
) {
  return ['inventory_task', '/inventory_task/{task_id}', toValue(params)] as const
}

export function getInventoryTaskTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.inventory_task>[0]>,
  options?: Parameters<ReturnType<typeof client.inventory_task>['get']>[0],
) {
  return {
    queryKey: computed(() => getInventoryTaskTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .inventory_task(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.inventory_task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.inventory_task>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInventoryTaskTaskIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInventoryTaskTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .inventory_task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOrderTaskQueryKey(options?: Parameters<typeof client.order_task.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['order_task', '/order_task', keyArgs] as const
}

export function getOrderTaskQueryOptions(options?: Parameters<typeof client.order_task.get>[0]) {
  return {
    queryKey: getOrderTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.order_task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOrderTask<
  TData = Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.order_task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.order_task.get>>, { error: null }>['data'],
          ReturnType<typeof getOrderTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.order_task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOrderTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.order_task.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.order_task.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.order_task.post>[0]
            options?: Parameters<typeof client.order_task.post>[1]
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

export function getOrderTaskTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.order_task>[0]>,
) {
  return ['order_task', '/order_task/{task_id}', toValue(params)] as const
}

export function getOrderTaskTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.order_task>[0]>,
  options?: Parameters<ReturnType<typeof client.order_task>['get']>[0],
) {
  return {
    queryKey: computed(() => getOrderTaskTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .order_task(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOrderTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.order_task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.order_task>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOrderTaskTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.order_task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOrderTaskTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .order_task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getScheduleQueryKey(options: Parameters<typeof client.schedule.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule', '/schedule', keyArgs] as const
}

export function getScheduleQueryOptions(options: Parameters<typeof client.schedule.get>[0]) {
  return {
    queryKey: getScheduleQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedule.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSchedule<
  TData = Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.schedule.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.schedule.get>>, { error: null }>['data'],
          ReturnType<typeof getScheduleQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduleQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedule.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.schedule.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.schedule.post>[0]
            options?: Parameters<typeof client.schedule.post>[1]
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

export function getScheduleScheduleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
) {
  return ['schedule', '/schedule/{schedule_id}', toValue(params)] as const
}

export function getScheduleScheduleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: Parameters<ReturnType<typeof client.schedule>['get']>[0],
) {
  return {
    queryKey: computed(() => getScheduleScheduleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schedule(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useScheduleScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduleScheduleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.schedule>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getScheduleScheduleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schedule(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutScheduleScheduleIdMutationKey() {
  return ['schedule', '/schedule/{schedule_id}', 'PUT'] as const
}

export function getPutScheduleScheduleIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>) {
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
      const { data, error } = await client.schedule(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScheduleScheduleId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.schedule>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>) {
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
      const { data, error } = await client.schedule(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
) {
  return ['schedule', '/schedule/{schedule_id}/download_result_file', toValue(params)] as const
}

export function getScheduleScheduleIdDownloadResultFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: Parameters<ReturnType<typeof client.schedule>['download_result_file']['get']>[0],
) {
  return {
    queryKey: computed(() => getScheduleScheduleIdDownloadResultFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schedule(toValue(params))
        .download_result_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.schedule>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule>['download_result_file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduleScheduleIdDownloadResultFileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScheduleScheduleIdDownloadResultFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schedule(toValue(params))
          .download_result_file.get({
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

export function getScheduleTemplateQueryKey(
  options: Parameters<typeof client.schedule_template.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['schedule_template', '/schedule_template', keyArgs] as const
}

export function getScheduleTemplateQueryOptions(
  options: Parameters<typeof client.schedule_template.get>[0],
) {
  return {
    queryKey: getScheduleTemplateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.schedule_template.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.schedule_template.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.schedule_template.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduleTemplateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.schedule_template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getScheduleTemplateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.schedule_template.get({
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

export function getScheduleTemplateScheduleTemplateIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule_template>[0]>,
) {
  return [
    'schedule_template',
    '/schedule_template/{schedule_template_id}',
    toValue(params),
  ] as const
}

export function getScheduleTemplateScheduleTemplateIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.schedule_template>[0]>,
  options?: Parameters<ReturnType<typeof client.schedule_template>['get']>[0],
) {
  return {
    queryKey: computed(() => getScheduleTemplateScheduleTemplateIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .schedule_template(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.schedule_template>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.schedule_template>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getScheduleTemplateScheduleTemplateIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getScheduleTemplateScheduleTemplateIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .schedule_template(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTaskQueryKey(options?: Parameters<typeof client.task.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['task', '/task', keyArgs] as const
}

export function getTaskQueryOptions(options?: Parameters<typeof client.task.get>[0]) {
  return {
    queryKey: getTaskQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.task.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTask<
  TData = Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.task.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.task.get>>, { error: null }>['data'],
          ReturnType<typeof getTaskQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.task.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTaskQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.task.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.task.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.task.post>[0]
            options?: Parameters<typeof client.task.post>[1]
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

export function getTaskTaskIdQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>) {
  return ['task', '/task/{task_id}', toValue(params)] as const
}

export function getTaskTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
  options?: Parameters<ReturnType<typeof client.task>['get']>[0],
) {
  return {
    queryKey: computed(() => getTaskTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .task(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTaskTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.task>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaskTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.task>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTaskTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTaskTaskIdDownloadInputFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
) {
  return ['task', '/task/{task_id}/download_input_file', toValue(params)] as const
}

export function getTaskTaskIdDownloadInputFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
  options?: Parameters<ReturnType<typeof client.task>['download_input_file']['get']>[0],
) {
  return {
    queryKey: computed(() => getTaskTaskIdDownloadInputFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .task(toValue(params))
        .download_input_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task>['download_input_file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaskTaskIdDownloadInputFileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTaskTaskIdDownloadInputFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .task(toValue(params))
          .download_input_file.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTaskTaskIdDownloadResultFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
) {
  return ['task', '/task/{task_id}/download_result_file', toValue(params)] as const
}

export function getTaskTaskIdDownloadResultFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
  options?: Parameters<ReturnType<typeof client.task>['download_result_file']['get']>[0],
) {
  return {
    queryKey: computed(() => getTaskTaskIdDownloadResultFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .task(toValue(params))
        .download_result_file.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.task>['download_result_file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTaskTaskIdDownloadResultFileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getTaskTaskIdDownloadResultFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .task(toValue(params))
          .download_result_file.get({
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

export function getPostTaskTaskIdUploadFileMutationKey() {
  return ['task', '/task/{task_id}/upload_file', 'POST'] as const
}

export function getPostTaskTaskIdUploadFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.task>['upload_file']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>) {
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
      const { data, error } = await client.task(toValue(params)).upload_file.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.task>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
