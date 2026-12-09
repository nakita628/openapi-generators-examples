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

export function getPostV2TriggerWorkflowUrlMutationKey() {
  return ['v2', '/v2/trigger/{workflowUrl}', 'POST'] as const
}

export function getPostV2TriggerWorkflowUrlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.trigger>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.trigger>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.trigger>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.trigger>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.trigger>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TriggerWorkflowUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.trigger(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TriggerWorkflowUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.trigger>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.trigger>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.trigger>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.trigger>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.trigger>['post']>[1]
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
  const mutationDefaults = getPostV2TriggerWorkflowUrlMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2BatchTriggerMutationKey() {
  return ['v2', '/v2/batch/trigger', 'POST'] as const
}

export function getPostV2BatchTriggerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batch.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.batch.trigger.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.batch.trigger.post>[0]
      options?: Parameters<typeof client.v2.batch.trigger.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BatchTriggerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.batch.trigger.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BatchTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batch.trigger.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.batch.trigger.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.batch.trigger.post>[0]
            options?: Parameters<typeof client.v2.batch.trigger.post>[1]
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
  const mutationDefaults = getPostV2BatchTriggerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2WorkflowsRunsWorkflowRunIdMutationKey() {
  return ['v2', '/v2/workflows/runs/{workflowRunId}', 'DELETE'] as const
}

export function getDeleteV2WorkflowsRunsWorkflowRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.runs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.runs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.workflows.runs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WorkflowsRunsWorkflowRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.runs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WorkflowsRunsWorkflowRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.runs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.runs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.runs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[1]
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
  const mutationDefaults = getDeleteV2WorkflowsRunsWorkflowRunIdMutationOptions<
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

export function getDeleteV2WorkflowsRunsMutationKey() {
  return ['v2', '/v2/workflows/runs', 'DELETE'] as const
}

export function getDeleteV2WorkflowsRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.runs.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.runs.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.workflows.runs.delete>[0]
      options?: Parameters<typeof client.v2.workflows.runs.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WorkflowsRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.runs.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WorkflowsRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.runs.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.runs.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.workflows.runs.delete>[0]
            options?: Parameters<typeof client.v2.workflows.runs.delete>[1]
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
  const mutationDefaults = getDeleteV2WorkflowsRunsMutationOptions<TError, TOnMutateResult>()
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

export function getV2WorkflowsBulkActionsQueryKey(
  options?: Parameters<typeof client.v2.workflows.bulkActions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/workflows/bulkActions', keyArgs] as const
}

export function getV2WorkflowsBulkActionsQueryOptions(
  options?: Parameters<typeof client.v2.workflows.bulkActions.get>[0],
) {
  return {
    queryKey: getV2WorkflowsBulkActionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.workflows.bulkActions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WorkflowsBulkActions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WorkflowsBulkActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.workflows.bulkActions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WorkflowsBulkActionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.workflows.bulkActions.get({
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

export function getV2WorkflowsBulkActionsActionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.bulkActions>[0]>,
) {
  return ['v2', '/v2/workflows/bulkActions/{actionId}', toValue(params)] as const
}

export function getV2WorkflowsBulkActionsActionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.bulkActions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.workflows.bulkActions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WorkflowsBulkActionsActionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.workflows
        .bulkActions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WorkflowsBulkActionsActionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.bulkActions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WorkflowsBulkActionsActionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.workflows.bulkActions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WorkflowsBulkActionsActionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.workflows
          .bulkActions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2WorkflowsLogsQueryKey(
  options?: Parameters<typeof client.v2.workflows.logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/workflows/logs', keyArgs] as const
}

export function getV2WorkflowsLogsQueryOptions(
  options?: Parameters<typeof client.v2.workflows.logs.get>[0],
) {
  return {
    queryKey: getV2WorkflowsLogsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.workflows.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WorkflowsLogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.workflows.logs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.logs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.logs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WorkflowsLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.workflows.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WorkflowsLogsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.workflows.logs.get({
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

export function getV2WorkflowsDlqQueryKey(
  options?: Parameters<typeof client.v2.workflows.dlq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/workflows/dlq', keyArgs] as const
}

export function getV2WorkflowsDlqQueryOptions(
  options?: Parameters<typeof client.v2.workflows.dlq.get>[0],
) {
  return {
    queryKey: getV2WorkflowsDlqQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.workflows.dlq.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2WorkflowsDlq<
  TData = Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>, { error: null }>['data'],
          ReturnType<typeof getV2WorkflowsDlqQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.workflows.dlq.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2WorkflowsDlqQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.workflows.dlq.get({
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

export function getDeleteV2WorkflowsDlqMutationKey() {
  return ['v2', '/v2/workflows/dlq', 'DELETE'] as const
}

export function getDeleteV2WorkflowsDlqMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.delete>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WorkflowsDlqMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WorkflowsDlq<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.workflows.dlq.delete>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.delete>[1]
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
  const mutationDefaults = getDeleteV2WorkflowsDlqMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2WorkflowsDlqBulkMutationKey() {
  return ['v2', '/v2/workflows/dlq/bulk', 'DELETE'] as const
}

export function getDeleteV2WorkflowsDlqBulkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WorkflowsDlqBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.bulk.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WorkflowsDlqBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.bulk.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.bulk.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[1]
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
  const mutationDefaults = getDeleteV2WorkflowsDlqBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2WorkflowsDlqResumeBulkMutationKey() {
  return ['v2', '/v2/workflows/dlq/resume/bulk', 'POST'] as const
}

export function getPostV2WorkflowsDlqResumeBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqResumeBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.resume.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqResumeBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqResumeBulkMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2WorkflowsDlqRestartBulkMutationKey() {
  return ['v2', '/v2/workflows/dlq/restart/bulk', 'POST'] as const
}

export function getPostV2WorkflowsDlqRestartBulkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqRestartBulkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.restart.bulk.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqRestartBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.bulk.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.bulk.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqRestartBulkMutationOptions<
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

export function getDeleteV2WorkflowsDlqMultiMutationKey() {
  return ['v2', '/v2/workflows/dlq/multi', 'DELETE'] as const
}

export function getDeleteV2WorkflowsDlqMultiMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.multi.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.multi.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.workflows.dlq.multi.delete>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.multi.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WorkflowsDlqMultiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.multi.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WorkflowsDlqMulti<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.multi.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.multi.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.workflows.dlq.multi.delete>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.multi.delete>[1]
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
  const mutationDefaults = getDeleteV2WorkflowsDlqMultiMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WorkflowsDlqDlqIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq>[0]>,
) {
  return ['v2', '/v2/workflows/dlq/{dlqId}', toValue(params)] as const
}

export function getV2WorkflowsDlqDlqIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WorkflowsDlqDlqIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.workflows
        .dlq(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WorkflowsDlqDlqId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WorkflowsDlqDlqIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WorkflowsDlqDlqIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.workflows
          .dlq(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV2WorkflowsDlqDlqIdMutationKey() {
  return ['v2', '/v2/workflows/dlq/{dlqId}', 'DELETE'] as const
}

export function getDeleteV2WorkflowsDlqDlqIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WorkflowsDlqDlqIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WorkflowsDlqDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[1]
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
  const mutationDefaults = getDeleteV2WorkflowsDlqDlqIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2WorkflowsDlqResumeMultiMutationKey() {
  return ['v2', '/v2/workflows/dlq/resume/multi', 'POST'] as const
}

export function getPostV2WorkflowsDlqResumeMultiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.multi.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.multi.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqResumeMultiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.resume.multi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqResumeMulti<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.multi.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.multi.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqResumeMultiMutationOptions<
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

export function getPostV2WorkflowsDlqResumeDlqIdMutationKey() {
  return ['v2', '/v2/workflows/dlq/resume/{dlqId}', 'POST'] as const
}

export function getPostV2WorkflowsDlqResumeDlqIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.resume>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqResumeDlqIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq
        .resume(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqResumeDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.resume>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqResumeDlqIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2WorkflowsDlqResumeMutationKey() {
  return ['v2', '/v2/workflows/dlq/resume', 'POST'] as const
}

export function getPostV2WorkflowsDlqResumeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.resume.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.resume.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqResume<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.workflows.dlq.resume.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.resume.post>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqResumeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2WorkflowsDlqRestartMultiMutationKey() {
  return ['v2', '/v2/workflows/dlq/restart/multi', 'POST'] as const
}

export function getPostV2WorkflowsDlqRestartMultiMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.multi.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.multi.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqRestartMultiMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.restart.multi.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqRestartMulti<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.multi.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.multi.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqRestartMultiMutationOptions<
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

export function getPostV2WorkflowsDlqRestartDlqIdMutationKey() {
  return ['v2', '/v2/workflows/dlq/restart/{dlqId}', 'POST'] as const
}

export function getPostV2WorkflowsDlqRestartDlqIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.restart>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqRestartDlqIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq
        .restart(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqRestartDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.restart>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqRestartDlqIdMutationOptions<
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

export function getPostV2WorkflowsDlqRestartMutationKey() {
  return ['v2', '/v2/workflows/dlq/restart', 'POST'] as const
}

export function getPostV2WorkflowsDlqRestartMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.restart.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.restart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqRestartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq.restart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.workflows.dlq.restart.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.restart.post>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqRestartMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2WorkflowsDlqCallbackDlqIdMutationKey() {
  return ['v2', '/v2/workflows/dlq/callback/{dlqId}', 'POST'] as const
}

export function getPostV2WorkflowsDlqCallbackDlqIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.callback>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WorkflowsDlqCallbackDlqIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq
        .callback(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WorkflowsDlqCallbackDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.callback>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[1]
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
  const mutationDefaults = getPostV2WorkflowsDlqCallbackDlqIdMutationOptions<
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

export function getDeleteV2WorkflowsDlqCallbackDlqIdMutationKey() {
  return ['v2', '/v2/workflows/dlq/callback/{dlqId}', 'DELETE'] as const
}

export function getDeleteV2WorkflowsDlqCallbackDlqIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.callback>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WorkflowsDlqCallbackDlqIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.workflows.dlq
        .callback(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WorkflowsDlqCallbackDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.workflows.dlq.callback>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[1]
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
  const mutationDefaults = getDeleteV2WorkflowsDlqCallbackDlqIdMutationOptions<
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

export function getV2KeysRotateQueryKey() {
  return ['v2', '/v2/keys/rotate'] as const
}

export function getV2KeysRotateQueryOptions(
  options?: Parameters<typeof client.v2.keys.rotate.get>[0],
) {
  return {
    queryKey: getV2KeysRotateQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.keys.rotate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2KeysRotate<
  TData = Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>, { error: null }>['data'],
          ReturnType<typeof getV2KeysRotateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.keys.rotate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2KeysRotateQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.keys.rotate.get({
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

export function getPostV2NotifyEventIdMutationKey() {
  return ['v2', '/v2/notify/{eventId}', 'POST'] as const
}

export function getPostV2NotifyEventIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.notify>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.notify>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.notify>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.notify>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.notify>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2NotifyEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.notify(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2NotifyEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.notify>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.notify>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.notify>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.notify>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.notify>['post']>[1]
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
  const mutationDefaults = getPostV2NotifyEventIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2NotifyWorkflowRunIdEventIdMutationKey() {
  return ['v2', '/v2/notify/{workflowRunId}/{eventId}', 'POST'] as const
}

export function getPostV2NotifyWorkflowRunIdEventIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.notify>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.notify>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.notify>>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.notify>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2NotifyWorkflowRunIdEventIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .notify(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2NotifyWorkflowRunIdEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.notify>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.notify>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.notify>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.notify>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[1]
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
  const mutationDefaults = getPostV2NotifyWorkflowRunIdEventIdMutationOptions<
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

export function getV2WaitersEventIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.waiters>[0]>,
) {
  return ['v2', '/v2/waiters/{eventId}', toValue(params)] as const
}

export function getV2WaitersEventIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.waiters>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.waiters>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2WaitersEventIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .waiters(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2WaitersEventId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.waiters>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2WaitersEventIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.waiters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2WaitersEventIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .waiters(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
