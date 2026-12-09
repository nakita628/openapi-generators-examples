import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2TriggerWorkflowUrlKey() {
  return ['v2', '/v2/trigger/{workflowUrl}', 'POST'] as const
}

export function usePostV2TriggerWorkflowUrl<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.trigger>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.trigger>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.trigger>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.trigger>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.trigger>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2TriggerWorkflowUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.trigger>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.trigger>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.trigger>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.trigger>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.trigger>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.trigger(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BatchTriggerKey() {
  return ['v2', '/v2/batch/trigger', 'POST'] as const
}

export function usePostV2BatchTrigger<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batch.trigger.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.batch.trigger.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.batch.trigger.post>[0]
      options?: Parameters<typeof client.v2.batch.trigger.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BatchTriggerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.batch.trigger.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.batch.trigger.post>[0]
        options?: Parameters<typeof client.v2.batch.trigger.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.batch.trigger.post>[0]
            options?: Parameters<typeof client.v2.batch.trigger.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.batch.trigger.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2WorkflowsRunsWorkflowRunIdKey() {
  return ['v2', '/v2/workflows/runs/{workflowRunId}', 'DELETE'] as const
}

export function useDeleteV2WorkflowsRunsWorkflowRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.runs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.runs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.runs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WorkflowsRunsWorkflowRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.runs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.runs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.runs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2WorkflowsRunsKey() {
  return ['v2', '/v2/workflows/runs', 'DELETE'] as const
}

export function useDeleteV2WorkflowsRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.runs.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.runs.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.workflows.runs.delete>[0]
      options?: Parameters<typeof client.v2.workflows.runs.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WorkflowsRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.workflows.runs.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.workflows.runs.delete>[0]
        options?: Parameters<typeof client.v2.workflows.runs.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.workflows.runs.delete>[0]
            options?: Parameters<typeof client.v2.workflows.runs.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.runs.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2MessagesMessageIdRetryKey() {
  return ['v2', '/v2/messages/{messageId}/retry', 'POST'] as const
}

export function usePostV2MessagesMessageIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.messages>['retry']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.messages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.messages>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2MessagesMessageIdRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.messages>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.messages>['retry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.messages(params).retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2WorkflowsBulkActionsKey(
  options?: Parameters<typeof client.v2.workflows.bulkActions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/workflows/bulkActions', keyArgs] as const
}

export function useGetV2WorkflowsBulkActions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.workflows.bulkActions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsBulkActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.bulkActions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WorkflowsBulkActions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.workflows.bulkActions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsBulkActionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.bulkActions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.bulkActions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2WorkflowsBulkActionsActionIdKey(
  params: Parameters<typeof client.v2.workflows.bulkActions>[0],
) {
  return ['v2', '/v2/workflows/bulkActions/{actionId}', params] as const
}

export function useGetV2WorkflowsBulkActionsActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.bulkActions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.workflows.bulkActions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsBulkActionsActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.bulkActions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WorkflowsBulkActionsActionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.bulkActions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.workflows.bulkActions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsBulkActionsActionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.bulkActions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.bulkActions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2WorkflowsLogsKey(
  options?: Parameters<typeof client.v2.workflows.logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/workflows/logs', keyArgs] as const
}

export function useGetV2WorkflowsLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.workflows.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.workflows.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WorkflowsLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.workflows.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.workflows.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2WorkflowsDlqKey(
  options?: Parameters<typeof client.v2.workflows.dlq.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/workflows/dlq', keyArgs] as const
}

export function useGetV2WorkflowsDlq<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.workflows.dlq.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsDlqKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.dlq.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WorkflowsDlq<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.workflows.dlq.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsDlqKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.dlq.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2WorkflowsDlqKey() {
  return ['v2', '/v2/workflows/dlq', 'DELETE'] as const
}

export function useDeleteV2WorkflowsDlq<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.delete>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WorkflowsDlqKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.workflows.dlq.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.workflows.dlq.delete>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.workflows.dlq.delete>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2WorkflowsDlqBulkKey() {
  return ['v2', '/v2/workflows/dlq/bulk', 'DELETE'] as const
}

export function useDeleteV2WorkflowsDlqBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.bulk.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.bulk.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WorkflowsDlqBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.bulk.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.bulk.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.bulk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqResumeBulkKey() {
  return ['v2', '/v2/workflows/dlq/resume/bulk', 'POST'] as const
}

export function usePostV2WorkflowsDlqResumeBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqResumeBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.resume.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.resume.bulk.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqRestartBulkKey() {
  return ['v2', '/v2/workflows/dlq/restart/bulk', 'POST'] as const
}

export function usePostV2WorkflowsDlqRestartBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqRestartBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.restart.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.restart.bulk.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2WorkflowsDlqMultiKey() {
  return ['v2', '/v2/workflows/dlq/multi', 'DELETE'] as const
}

export function useDeleteV2WorkflowsDlqMulti<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.multi.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.multi.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.workflows.dlq.multi.delete>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.multi.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WorkflowsDlqMultiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.multi.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.workflows.dlq.multi.delete>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.multi.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.workflows.dlq.multi.delete>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.multi.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.multi.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2WorkflowsDlqDlqIdKey(
  params: Parameters<typeof client.v2.workflows.dlq>[0],
) {
  return ['v2', '/v2/workflows/dlq/{dlqId}', params] as const
}

export function useGetV2WorkflowsDlqDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.dlq>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsDlqDlqIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.dlq(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WorkflowsDlqDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.dlq>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WorkflowsDlqDlqIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.workflows.dlq(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2WorkflowsDlqDlqIdKey() {
  return ['v2', '/v2/workflows/dlq/{dlqId}', 'DELETE'] as const
}

export function useDeleteV2WorkflowsDlqDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.dlq>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WorkflowsDlqDlqIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqResumeMultiKey() {
  return ['v2', '/v2/workflows/dlq/resume/multi', 'POST'] as const
}

export function usePostV2WorkflowsDlqResumeMulti<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.multi.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.multi.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqResumeMultiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.multi.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.resume.multi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.resume.multi.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqResumeDlqIdKey() {
  return ['v2', '/v2/workflows/dlq/resume/{dlqId}', 'POST'] as const
}

export function usePostV2WorkflowsDlqResumeDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.dlq.resume>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqResumeDlqIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.resume>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq
          .resume(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqResumeKey() {
  return ['v2', '/v2/workflows/dlq/resume', 'POST'] as const
}

export function usePostV2WorkflowsDlqResume<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.resume.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.resume.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.resume.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.workflows.dlq.resume.post>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.resume.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.workflows.dlq.resume.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.resume.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqRestartMultiKey() {
  return ['v2', '/v2/workflows/dlq/restart/multi', 'POST'] as const
}

export function usePostV2WorkflowsDlqRestartMulti<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.multi.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.multi.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqRestartMultiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.multi.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.restart.multi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.restart.multi.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqRestartDlqIdKey() {
  return ['v2', '/v2/workflows/dlq/restart/{dlqId}', 'POST'] as const
}

export function usePostV2WorkflowsDlqRestartDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.dlq.restart>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqRestartDlqIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.restart>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq
          .restart(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqRestartKey() {
  return ['v2', '/v2/workflows/dlq/restart', 'POST'] as const
}

export function usePostV2WorkflowsDlqRestart<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.workflows.dlq.restart.post>[0]
      options?: Parameters<typeof client.v2.workflows.dlq.restart.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqRestartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.workflows.dlq.restart.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.workflows.dlq.restart.post>[0]
        options?: Parameters<typeof client.v2.workflows.dlq.restart.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.workflows.dlq.restart.post>[0]
            options?: Parameters<typeof client.v2.workflows.dlq.restart.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq.restart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WorkflowsDlqCallbackDlqIdKey() {
  return ['v2', '/v2/workflows/dlq/callback/{dlqId}', 'POST'] as const
}

export function usePostV2WorkflowsDlqCallbackDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.dlq.callback>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WorkflowsDlqCallbackDlqIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq
          .callback(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2WorkflowsDlqCallbackDlqIdKey() {
  return ['v2', '/v2/workflows/dlq/callback/{dlqId}', 'DELETE'] as const
}

export function useDeleteV2WorkflowsDlqCallbackDlqId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.workflows.dlq.callback>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WorkflowsDlqCallbackDlqIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.workflows.dlq.callback>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.workflows.dlq
          .callback(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2FlowControlKey() {
  return ['v2', '/v2/flowControl'] as const
}

export function useGetV2FlowControl<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.flowControl.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.flowControl.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.flowControl.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2FlowControlKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.flowControl.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.flowControl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2FlowControl<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.flowControl.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.flowControl.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.flowControl.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2FlowControlKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.flowControl.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.flowControl.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2FlowControlFlowControlKeyKey(
  params: Parameters<typeof client.v2.flowControl>[0],
) {
  return ['v2', '/v2/flowControl/{flowControlKey}', params] as const
}

export function useGetV2FlowControlFlowControlKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.flowControl>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.flowControl>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FlowControlFlowControlKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.flowControl(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2FlowControlFlowControlKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.flowControl>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.flowControl>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2FlowControlFlowControlKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.flowControl(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2FlowControlFlowControlKeyPauseKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/pause', 'POST'] as const
}

export function usePostV2FlowControlFlowControlKeyPause<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pause']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.flowControl>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2FlowControlFlowControlKeyPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pause']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['pause']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .flowControl(params)
          .pause.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2FlowControlFlowControlKeyResumeKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/resume', 'POST'] as const
}

export function usePostV2FlowControlFlowControlKeyResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resume']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.flowControl>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2FlowControlFlowControlKeyResumeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resume']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['resume']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .flowControl(params)
          .resume.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2FlowControlFlowControlKeyPinKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/pin', 'POST'] as const
}

export function usePostV2FlowControlFlowControlKeyPin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.flowControl>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2FlowControlFlowControlKeyPinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['pin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['pin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.flowControl(params).pin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2FlowControlFlowControlKeyUnpinKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/unpin', 'POST'] as const
}

export function usePostV2FlowControlFlowControlKeyUnpin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['unpin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.flowControl>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['unpin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2FlowControlFlowControlKeyUnpinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['unpin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['unpin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .flowControl(params)
          .unpin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2FlowControlFlowControlKeyResetRateKey() {
  return ['v2', '/v2/flowControl/{flowControlKey}/resetRate', 'POST'] as const
}

export function usePostV2FlowControlFlowControlKeyResetRate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.flowControl>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2FlowControlFlowControlKeyResetRateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.flowControl>['resetRate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .flowControl(params)
          .resetRate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2GlobalParallelismKey() {
  return ['v2', '/v2/globalParallelism'] as const
}

export function useGetV2GlobalParallelism<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.globalParallelism.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.globalParallelism.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.globalParallelism.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlobalParallelismKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.globalParallelism.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.globalParallelism.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2GlobalParallelism<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.globalParallelism.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.globalParallelism.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.globalParallelism.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2GlobalParallelismKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.globalParallelism.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.globalParallelism.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2KeysKey() {
  return ['v2', '/v2/keys'] as const
}

export function useGetV2Keys<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2KeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Keys<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.keys.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.keys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2KeysKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.keys.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2KeysRotateKey() {
  return ['v2', '/v2/keys/rotate'] as const
}

export function useGetV2KeysRotate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.keys.rotate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2KeysRotateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.keys.rotate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KeysRotate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.keys.rotate.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2KeysRotateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.keys.rotate.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2KeysRotateKey() {
  return ['v2', '/v2/keys/rotate', 'POST'] as const
}

export function usePostV2KeysRotate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.keys.rotate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.keys.rotate.post>[0]
      options?: Parameters<typeof client.v2.keys.rotate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2KeysRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.keys.rotate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.keys.rotate.post>[0]
        options?: Parameters<typeof client.v2.keys.rotate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.keys.rotate.post>[0]
            options?: Parameters<typeof client.v2.keys.rotate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.keys.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2NotifyEventIdKey() {
  return ['v2', '/v2/notify/{eventId}', 'POST'] as const
}

export function usePostV2NotifyEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.notify>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.notify>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.notify>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.notify>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.notify>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2NotifyEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.notify>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.notify>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.notify>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.notify>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.notify>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.notify(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2NotifyWorkflowRunIdEventIdKey() {
  return ['v2', '/v2/notify/{workflowRunId}/{eventId}', 'POST'] as const
}

export function usePostV2NotifyWorkflowRunIdEventId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.notify>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.notify>[0],
  params2: Parameters<ReturnType<typeof client.v2.notify>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.notify>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2NotifyWorkflowRunIdEventIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.notify>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v2.notify>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.notify(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2WaitersEventIdKey(params: Parameters<typeof client.v2.waiters>[0]) {
  return ['v2', '/v2/waiters/{eventId}', params] as const
}

export function useGetV2WaitersEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.waiters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.waiters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WaitersEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.waiters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WaitersEventId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.waiters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.waiters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WaitersEventIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.waiters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.waiters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
