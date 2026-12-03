import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetLogs20140328AssociateKmsKeyKey() {
  return ['#X-Amz-Target=Logs_20140328.AssociateKmsKey'] as const
}

export function getXAmzTargetLogs20140328CancelExportTaskKey() {
  return ['#X-Amz-Target=Logs_20140328.CancelExportTask'] as const
}

export function getXAmzTargetLogs20140328CreateExportTaskKey() {
  return ['#X-Amz-Target=Logs_20140328.CreateExportTask'] as const
}

export function getXAmzTargetLogs20140328CreateLogGroupKey() {
  return ['#X-Amz-Target=Logs_20140328.CreateLogGroup'] as const
}

export function getXAmzTargetLogs20140328CreateLogStreamKey() {
  return ['#X-Amz-Target=Logs_20140328.CreateLogStream'] as const
}

export function getXAmzTargetLogs20140328DeleteAccountPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy'] as const
}

export function getXAmzTargetLogs20140328DeleteDataProtectionPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy'] as const
}

export function getXAmzTargetLogs20140328DeleteDestinationKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteDestination'] as const
}

export function getXAmzTargetLogs20140328DeleteLogGroupKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteLogGroup'] as const
}

export function getXAmzTargetLogs20140328DeleteLogStreamKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteLogStream'] as const
}

export function getXAmzTargetLogs20140328DeleteMetricFilterKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteMetricFilter'] as const
}

export function getXAmzTargetLogs20140328DeleteQueryDefinitionKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition'] as const
}

export function getXAmzTargetLogs20140328DeleteResourcePolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy'] as const
}

export function getXAmzTargetLogs20140328DeleteRetentionPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy'] as const
}

export function getXAmzTargetLogs20140328DeleteSubscriptionFilterKey() {
  return ['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter'] as const
}

export function getXAmzTargetLogs20140328DescribeAccountPoliciesKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies'] as const
}

export function getXAmzTargetLogs20140328DescribeDestinationsKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeDestinations'] as const
}

export function getXAmzTargetLogs20140328DescribeExportTasksKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeExportTasks'] as const
}

export function getXAmzTargetLogs20140328DescribeLogGroupsKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeLogGroups'] as const
}

export function getXAmzTargetLogs20140328DescribeLogStreamsKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeLogStreams'] as const
}

export function getXAmzTargetLogs20140328DescribeMetricFiltersKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeMetricFilters'] as const
}

export function getXAmzTargetLogs20140328DescribeQueriesKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeQueries'] as const
}

export function getXAmzTargetLogs20140328DescribeQueryDefinitionsKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions'] as const
}

export function getXAmzTargetLogs20140328DescribeResourcePoliciesKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies'] as const
}

export function getXAmzTargetLogs20140328DescribeSubscriptionFiltersKey() {
  return ['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters'] as const
}

export function getXAmzTargetLogs20140328DisassociateKmsKeyKey() {
  return ['#X-Amz-Target=Logs_20140328.DisassociateKmsKey'] as const
}

export function getXAmzTargetLogs20140328FilterLogEventsKey() {
  return ['#X-Amz-Target=Logs_20140328.FilterLogEvents'] as const
}

export function getXAmzTargetLogs20140328GetDataProtectionPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy'] as const
}

export function getXAmzTargetLogs20140328GetLogEventsKey() {
  return ['#X-Amz-Target=Logs_20140328.GetLogEvents'] as const
}

export function getXAmzTargetLogs20140328GetLogGroupFieldsKey() {
  return ['#X-Amz-Target=Logs_20140328.GetLogGroupFields'] as const
}

export function getXAmzTargetLogs20140328GetLogRecordKey() {
  return ['#X-Amz-Target=Logs_20140328.GetLogRecord'] as const
}

export function getXAmzTargetLogs20140328GetQueryResultsKey() {
  return ['#X-Amz-Target=Logs_20140328.GetQueryResults'] as const
}

export function getXAmzTargetLogs20140328ListTagsForResourceKey() {
  return ['#X-Amz-Target=Logs_20140328.ListTagsForResource'] as const
}

export function getXAmzTargetLogs20140328ListTagsLogGroupKey() {
  return ['#X-Amz-Target=Logs_20140328.ListTagsLogGroup'] as const
}

export function getXAmzTargetLogs20140328PutAccountPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.PutAccountPolicy'] as const
}

export function getXAmzTargetLogs20140328PutDataProtectionPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy'] as const
}

export function getXAmzTargetLogs20140328PutDestinationKey() {
  return ['#X-Amz-Target=Logs_20140328.PutDestination'] as const
}

export function getXAmzTargetLogs20140328PutDestinationPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.PutDestinationPolicy'] as const
}

export function getXAmzTargetLogs20140328PutLogEventsKey() {
  return ['#X-Amz-Target=Logs_20140328.PutLogEvents'] as const
}

export function getXAmzTargetLogs20140328PutMetricFilterKey() {
  return ['#X-Amz-Target=Logs_20140328.PutMetricFilter'] as const
}

export function getXAmzTargetLogs20140328PutQueryDefinitionKey() {
  return ['#X-Amz-Target=Logs_20140328.PutQueryDefinition'] as const
}

export function getXAmzTargetLogs20140328PutResourcePolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.PutResourcePolicy'] as const
}

export function getXAmzTargetLogs20140328PutRetentionPolicyKey() {
  return ['#X-Amz-Target=Logs_20140328.PutRetentionPolicy'] as const
}

export function getXAmzTargetLogs20140328PutSubscriptionFilterKey() {
  return ['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter'] as const
}

export function getXAmzTargetLogs20140328StartQueryKey() {
  return ['#X-Amz-Target=Logs_20140328.StartQuery'] as const
}

export function getXAmzTargetLogs20140328StopQueryKey() {
  return ['#X-Amz-Target=Logs_20140328.StopQuery'] as const
}

export function getXAmzTargetLogs20140328TagLogGroupKey() {
  return ['#X-Amz-Target=Logs_20140328.TagLogGroup'] as const
}

export function getXAmzTargetLogs20140328TagResourceKey() {
  return ['#X-Amz-Target=Logs_20140328.TagResource'] as const
}

export function getXAmzTargetLogs20140328TestMetricFilterKey() {
  return ['#X-Amz-Target=Logs_20140328.TestMetricFilter'] as const
}

export function getXAmzTargetLogs20140328UntagLogGroupKey() {
  return ['#X-Amz-Target=Logs_20140328.UntagLogGroup'] as const
}

export function getXAmzTargetLogs20140328UntagResourceKey() {
  return ['#X-Amz-Target=Logs_20140328.UntagResource'] as const
}

export function getPostXAmzTargetLogs20140328AssociateKmsKeyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.AssociateKmsKey',
    '/#X-Amz-Target=Logs_20140328.AssociateKmsKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328AssociateKmsKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328AssociateKmsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.AssociateKmsKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328AssociateKmsKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328AssociateKmsKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328CancelExportTaskMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CancelExportTask',
    '/#X-Amz-Target=Logs_20140328.CancelExportTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328CancelExportTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328CancelExportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.CancelExportTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328CancelExportTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328CancelExportTaskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328CreateExportTaskMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CreateExportTask',
    '/#X-Amz-Target=Logs_20140328.CreateExportTask',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328CreateExportTaskMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328CreateExportTaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.CreateExportTask'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328CreateExportTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328CreateExportTaskMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328CreateLogGroupMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CreateLogGroup',
    '/#X-Amz-Target=Logs_20140328.CreateLogGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328CreateLogGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328CreateLogGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.CreateLogGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328CreateLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328CreateLogGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328CreateLogStreamMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CreateLogStream',
    '/#X-Amz-Target=Logs_20140328.CreateLogStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328CreateLogStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328CreateLogStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.CreateLogStream'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328CreateLogStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328CreateLogStreamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteAccountPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteAccountPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteAccountPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteAccountPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteAccountPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteDataProtectionPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteDataProtectionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteDataProtectionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteDataProtectionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteDataProtectionPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteDestinationMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteDestination',
    '/#X-Amz-Target=Logs_20140328.DeleteDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteLogGroupMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteLogGroup',
    '/#X-Amz-Target=Logs_20140328.DeleteLogGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteLogGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteLogGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteLogGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteLogGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteLogStreamMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteLogStream',
    '/#X-Amz-Target=Logs_20140328.DeleteLogStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteLogStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteLogStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteLogStream'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteLogStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteLogStreamMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteMetricFilterMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteMetricFilter',
    '/#X-Amz-Target=Logs_20140328.DeleteMetricFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteMetricFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteMetricFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteMetricFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteMetricFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteMetricFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteQueryDefinitionMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteQueryDefinition',
    '/#X-Amz-Target=Logs_20140328.DeleteQueryDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteQueryDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteQueryDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DeleteQueryDefinition'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteQueryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteQueryDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteResourcePolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteResourcePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteRetentionPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteRetentionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteRetentionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteRetentionPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DeleteSubscriptionFilterMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter',
    '/#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DeleteSubscriptionFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DeleteSubscriptionFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DeleteSubscriptionFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DeleteSubscriptionFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeAccountPoliciesMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
    '/#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeAccountPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeAccountPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DescribeAccountPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeAccountPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeAccountPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeDestinationsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeDestinations',
    '/#X-Amz-Target=Logs_20140328.DescribeDestinations',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeDestinationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeDestinations'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeDestinationsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeExportTasksMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeExportTasks',
    '/#X-Amz-Target=Logs_20140328.DescribeExportTasks',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeExportTasksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeExportTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeExportTasks'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeExportTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeExportTasksMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeLogGroupsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeLogGroups',
    '/#X-Amz-Target=Logs_20140328.DescribeLogGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeLogGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeLogGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeLogGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeLogGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeLogGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeLogStreamsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeLogStreams',
    '/#X-Amz-Target=Logs_20140328.DescribeLogStreams',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeLogStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeLogStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeLogStreams'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeLogStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeLogStreamsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeMetricFiltersMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
    '/#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeMetricFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeMetricFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DescribeMetricFilters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeMetricFilters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeMetricFiltersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeQueriesMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeQueries',
    '/#X-Amz-Target=Logs_20140328.DescribeQueries',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeQueriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeQueries'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeQueries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeQueriesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeQueryDefinitionsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
    '/#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeQueryDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeQueryDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeQueryDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeQueryDefinitionsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeResourcePoliciesMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
    '/#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeResourcePoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeResourcePoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DescribeResourcePolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeResourcePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DescribeResourcePoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DescribeSubscriptionFiltersMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
    '/#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DescribeSubscriptionFiltersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DescribeSubscriptionFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DescribeSubscriptionFilters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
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
    const mutationDefaults =
      getPostXAmzTargetLogs20140328DescribeSubscriptionFiltersMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328DisassociateKmsKeyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DisassociateKmsKey',
    '/#X-Amz-Target=Logs_20140328.DisassociateKmsKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328DisassociateKmsKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328DisassociateKmsKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.DisassociateKmsKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328DisassociateKmsKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328DisassociateKmsKeyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328FilterLogEventsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.FilterLogEvents',
    '/#X-Amz-Target=Logs_20140328.FilterLogEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328FilterLogEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328FilterLogEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.FilterLogEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328FilterLogEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328FilterLogEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328GetDataProtectionPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
    '/#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328GetDataProtectionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328GetDataProtectionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328GetDataProtectionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328GetDataProtectionPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328GetLogEventsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetLogEvents',
    '/#X-Amz-Target=Logs_20140328.GetLogEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328GetLogEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328GetLogEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetLogEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328GetLogEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328GetLogEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328GetLogGroupFieldsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetLogGroupFields',
    '/#X-Amz-Target=Logs_20140328.GetLogGroupFields',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328GetLogGroupFieldsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328GetLogGroupFieldsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetLogGroupFields'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328GetLogGroupFields<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328GetLogGroupFieldsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328GetLogRecordMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetLogRecord',
    '/#X-Amz-Target=Logs_20140328.GetLogRecord',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328GetLogRecordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328GetLogRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetLogRecord'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328GetLogRecord<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328GetLogRecordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328GetQueryResultsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetQueryResults',
    '/#X-Amz-Target=Logs_20140328.GetQueryResults',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328GetQueryResultsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328GetQueryResultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetQueryResults'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328GetQueryResults<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328GetQueryResultsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.ListTagsForResource',
    '/#X-Amz-Target=Logs_20140328.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.ListTagsForResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328ListTagsForResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328ListTagsLogGroupMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
    '/#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328ListTagsLogGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328ListTagsLogGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.ListTagsLogGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328ListTagsLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328ListTagsLogGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutAccountPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutAccountPolicy',
    '/#X-Amz-Target=Logs_20140328.PutAccountPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutAccountPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutAccountPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutAccountPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutAccountPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutAccountPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutDataProtectionPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy',
    '/#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutDataProtectionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutDataProtectionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutDataProtectionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutDataProtectionPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutDestinationMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutDestination',
    '/#X-Amz-Target=Logs_20140328.PutDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutDestination'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutDestinationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutDestinationPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutDestinationPolicy',
    '/#X-Amz-Target=Logs_20140328.PutDestinationPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutDestinationPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutDestinationPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutDestinationPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutDestinationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutDestinationPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutLogEventsMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutLogEvents',
    '/#X-Amz-Target=Logs_20140328.PutLogEvents',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutLogEventsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutLogEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutLogEvents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutLogEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutLogEventsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutMetricFilterMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutMetricFilter',
    '/#X-Amz-Target=Logs_20140328.PutMetricFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutMetricFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutMetricFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutMetricFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutMetricFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutMetricFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutQueryDefinitionMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutQueryDefinition',
    '/#X-Amz-Target=Logs_20140328.PutQueryDefinition',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutQueryDefinitionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutQueryDefinitionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutQueryDefinition'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutQueryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutQueryDefinitionMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutResourcePolicy',
    '/#X-Amz-Target=Logs_20140328.PutResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutResourcePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutResourcePolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutRetentionPolicyMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutRetentionPolicy',
    '/#X-Amz-Target=Logs_20140328.PutRetentionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutRetentionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutRetentionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutRetentionPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutRetentionPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328PutSubscriptionFilterMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutSubscriptionFilter',
    '/#X-Amz-Target=Logs_20140328.PutSubscriptionFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328PutSubscriptionFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328PutSubscriptionFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Logs_20140328.PutSubscriptionFilter'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328PutSubscriptionFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328PutSubscriptionFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328StartQueryMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.StartQuery',
    '/#X-Amz-Target=Logs_20140328.StartQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328StartQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328StartQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.StartQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328StartQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328StartQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328StopQueryMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.StopQuery',
    '/#X-Amz-Target=Logs_20140328.StopQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328StopQueryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328StopQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.StopQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328StopQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetLogs20140328StopQueryMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328TagLogGroupMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.TagLogGroup',
    '/#X-Amz-Target=Logs_20140328.TagLogGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328TagLogGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328TagLogGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.TagLogGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328TagLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328TagLogGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328TagResourceMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.TagResource',
    '/#X-Amz-Target=Logs_20140328.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328TagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328TestMetricFilterMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.TestMetricFilter',
    '/#X-Amz-Target=Logs_20140328.TestMetricFilter',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328TestMetricFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328TestMetricFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.TestMetricFilter'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328TestMetricFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328TestMetricFilterMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328UntagLogGroupMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.UntagLogGroup',
    '/#X-Amz-Target=Logs_20140328.UntagLogGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328UntagLogGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328UntagLogGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.UntagLogGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328UntagLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328UntagLogGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetLogs20140328UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.UntagResource',
    '/#X-Amz-Target=Logs_20140328.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetLogs20140328UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetLogs20140328UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Logs_20140328.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetLogs20140328UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetLogs20140328UntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
