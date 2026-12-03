import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetLogs20140328AssociateKmsKeyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.AssociateKmsKey',
    '/#X-Amz-Target=Logs_20140328.AssociateKmsKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328AssociateKmsKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328AssociateKmsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.AssociateKmsKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.AssociateKmsKey'].post(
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

export function getPostXAmzTargetLogs20140328CancelExportTaskKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CancelExportTask',
    '/#X-Amz-Target=Logs_20140328.CancelExportTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328CancelExportTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328CancelExportTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CancelExportTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.CancelExportTask'].post(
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

export function getPostXAmzTargetLogs20140328CreateExportTaskKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CreateExportTask',
    '/#X-Amz-Target=Logs_20140328.CreateExportTask',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328CreateExportTask<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328CreateExportTaskKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateExportTask']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.CreateExportTask'].post(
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

export function getPostXAmzTargetLogs20140328CreateLogGroupKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CreateLogGroup',
    '/#X-Amz-Target=Logs_20140328.CreateLogGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328CreateLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328CreateLogGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.CreateLogGroup'].post(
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

export function getPostXAmzTargetLogs20140328CreateLogStreamKey() {
  return [
    '#X-Amz-Target=Logs_20140328.CreateLogStream',
    '/#X-Amz-Target=Logs_20140328.CreateLogStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328CreateLogStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328CreateLogStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.CreateLogStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.CreateLogStream'].post(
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

export function getPostXAmzTargetLogs20140328DeleteAccountPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteAccountPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteAccountPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteAccountPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteAccountPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DeleteAccountPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DeleteDataProtectionPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteDataProtectionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteDataProtectionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DeleteDataProtectionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DeleteDestinationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteDestination',
    '/#X-Amz-Target=Logs_20140328.DeleteDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteDestination'].post(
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

export function getPostXAmzTargetLogs20140328DeleteLogGroupKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteLogGroup',
    '/#X-Amz-Target=Logs_20140328.DeleteLogGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteLogGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteLogGroup'].post(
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

export function getPostXAmzTargetLogs20140328DeleteLogStreamKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteLogStream',
    '/#X-Amz-Target=Logs_20140328.DeleteLogStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteLogStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteLogStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteLogStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteLogStream'].post(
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

export function getPostXAmzTargetLogs20140328DeleteMetricFilterKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteMetricFilter',
    '/#X-Amz-Target=Logs_20140328.DeleteMetricFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteMetricFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteMetricFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteMetricFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DeleteMetricFilter'].post(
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

export function getPostXAmzTargetLogs20140328DeleteQueryDefinitionKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteQueryDefinition',
    '/#X-Amz-Target=Logs_20140328.DeleteQueryDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteQueryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteQueryDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteQueryDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DeleteQueryDefinition'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DeleteResourcePolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteResourcePolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DeleteResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DeleteRetentionPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy',
    '/#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteRetentionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DeleteRetentionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DeleteSubscriptionFilterKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter',
    '/#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DeleteSubscriptionFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DeleteSubscriptionFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DeleteSubscriptionFilter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DescribeAccountPoliciesKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
    '/#X-Amz-Target=Logs_20140328.DescribeAccountPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeAccountPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeAccountPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeAccountPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DescribeAccountPolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DescribeDestinationsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeDestinations',
    '/#X-Amz-Target=Logs_20140328.DescribeDestinations',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeDestinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DescribeDestinations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DescribeExportTasksKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeExportTasks',
    '/#X-Amz-Target=Logs_20140328.DescribeExportTasks',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeExportTasks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeExportTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeExportTasks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DescribeExportTasks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DescribeLogGroupsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeLogGroups',
    '/#X-Amz-Target=Logs_20140328.DescribeLogGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeLogGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeLogGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeLogGroups'].post(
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

export function getPostXAmzTargetLogs20140328DescribeLogStreamsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeLogStreams',
    '/#X-Amz-Target=Logs_20140328.DescribeLogStreams',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeLogStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeLogStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeLogStreams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeLogStreams'].post(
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

export function getPostXAmzTargetLogs20140328DescribeMetricFiltersKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
    '/#X-Amz-Target=Logs_20140328.DescribeMetricFilters',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeMetricFilters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeMetricFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeMetricFilters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DescribeMetricFilters'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DescribeQueriesKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeQueries',
    '/#X-Amz-Target=Logs_20140328.DescribeQueries',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeQueries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DescribeQueries'].post(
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

export function getPostXAmzTargetLogs20140328DescribeQueryDefinitionsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
    '/#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeQueryDefinitions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeQueryDefinitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DescribeQueryDefinitions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DescribeResourcePoliciesKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
    '/#X-Amz-Target=Logs_20140328.DescribeResourcePolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeResourcePolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeResourcePoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeResourcePolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DescribeResourcePolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DescribeSubscriptionFiltersKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
    '/#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DescribeSubscriptionFilters<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DescribeSubscriptionFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328DisassociateKmsKeyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.DisassociateKmsKey',
    '/#X-Amz-Target=Logs_20140328.DisassociateKmsKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328DisassociateKmsKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328DisassociateKmsKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.DisassociateKmsKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.DisassociateKmsKey'].post(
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

export function getPostXAmzTargetLogs20140328FilterLogEventsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.FilterLogEvents',
    '/#X-Amz-Target=Logs_20140328.FilterLogEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328FilterLogEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328FilterLogEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.FilterLogEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.FilterLogEvents'].post(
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

export function getPostXAmzTargetLogs20140328GetDataProtectionPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
    '/#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328GetDataProtectionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328GetDataProtectionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.GetDataProtectionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328GetLogEventsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetLogEvents',
    '/#X-Amz-Target=Logs_20140328.GetLogEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328GetLogEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328GetLogEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetLogEvents'].post(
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

export function getPostXAmzTargetLogs20140328GetLogGroupFieldsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetLogGroupFields',
    '/#X-Amz-Target=Logs_20140328.GetLogGroupFields',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328GetLogGroupFields<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328GetLogGroupFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogGroupFields']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetLogGroupFields'].post(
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

export function getPostXAmzTargetLogs20140328GetLogRecordKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetLogRecord',
    '/#X-Amz-Target=Logs_20140328.GetLogRecord',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328GetLogRecord<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328GetLogRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetLogRecord']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetLogRecord'].post(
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

export function getPostXAmzTargetLogs20140328GetQueryResultsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.GetQueryResults',
    '/#X-Amz-Target=Logs_20140328.GetQueryResults',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328GetQueryResults<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328GetQueryResultsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.GetQueryResults']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.GetQueryResults'].post(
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

export function getPostXAmzTargetLogs20140328ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=Logs_20140328.ListTagsForResource',
    '/#X-Amz-Target=Logs_20140328.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328ListTagsLogGroupKey() {
  return [
    '#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
    '/#X-Amz-Target=Logs_20140328.ListTagsLogGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328ListTagsLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328ListTagsLogGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.ListTagsLogGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.ListTagsLogGroup'].post(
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

export function getPostXAmzTargetLogs20140328PutAccountPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutAccountPolicy',
    '/#X-Amz-Target=Logs_20140328.PutAccountPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutAccountPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutAccountPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutAccountPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutAccountPolicy'].post(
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

export function getPostXAmzTargetLogs20140328PutDataProtectionPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy',
    '/#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutDataProtectionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutDataProtectionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.PutDataProtectionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328PutDestinationKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutDestination',
    '/#X-Amz-Target=Logs_20140328.PutDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutDestination'].post(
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

export function getPostXAmzTargetLogs20140328PutDestinationPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutDestinationPolicy',
    '/#X-Amz-Target=Logs_20140328.PutDestinationPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutDestinationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutDestinationPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutDestinationPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.PutDestinationPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328PutLogEventsKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutLogEvents',
    '/#X-Amz-Target=Logs_20140328.PutLogEvents',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutLogEvents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutLogEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutLogEvents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutLogEvents'].post(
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

export function getPostXAmzTargetLogs20140328PutMetricFilterKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutMetricFilter',
    '/#X-Amz-Target=Logs_20140328.PutMetricFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutMetricFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutMetricFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutMetricFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutMetricFilter'].post(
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

export function getPostXAmzTargetLogs20140328PutQueryDefinitionKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutQueryDefinition',
    '/#X-Amz-Target=Logs_20140328.PutQueryDefinition',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutQueryDefinition<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutQueryDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutQueryDefinition']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutQueryDefinition'].post(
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

export function getPostXAmzTargetLogs20140328PutResourcePolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutResourcePolicy',
    '/#X-Amz-Target=Logs_20140328.PutResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutResourcePolicy'].post(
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

export function getPostXAmzTargetLogs20140328PutRetentionPolicyKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutRetentionPolicy',
    '/#X-Amz-Target=Logs_20140328.PutRetentionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutRetentionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutRetentionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutRetentionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.PutRetentionPolicy'].post(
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

export function getPostXAmzTargetLogs20140328PutSubscriptionFilterKey() {
  return [
    '#X-Amz-Target=Logs_20140328.PutSubscriptionFilter',
    '/#X-Amz-Target=Logs_20140328.PutSubscriptionFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328PutSubscriptionFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328PutSubscriptionFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.PutSubscriptionFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Logs_20140328.PutSubscriptionFilter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetLogs20140328StartQueryKey() {
  return [
    '#X-Amz-Target=Logs_20140328.StartQuery',
    '/#X-Amz-Target=Logs_20140328.StartQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328StartQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328StartQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.StartQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.StartQuery'].post(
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

export function getPostXAmzTargetLogs20140328StopQueryKey() {
  return [
    '#X-Amz-Target=Logs_20140328.StopQuery',
    '/#X-Amz-Target=Logs_20140328.StopQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328StopQuery<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328StopQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.StopQuery']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.StopQuery'].post(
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

export function getPostXAmzTargetLogs20140328TagLogGroupKey() {
  return [
    '#X-Amz-Target=Logs_20140328.TagLogGroup',
    '/#X-Amz-Target=Logs_20140328.TagLogGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328TagLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328TagLogGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TagLogGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.TagLogGroup'].post(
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

export function getPostXAmzTargetLogs20140328TagResourceKey() {
  return [
    '#X-Amz-Target=Logs_20140328.TagResource',
    '/#X-Amz-Target=Logs_20140328.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.TagResource'].post(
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

export function getPostXAmzTargetLogs20140328TestMetricFilterKey() {
  return [
    '#X-Amz-Target=Logs_20140328.TestMetricFilter',
    '/#X-Amz-Target=Logs_20140328.TestMetricFilter',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328TestMetricFilter<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328TestMetricFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.TestMetricFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.TestMetricFilter'].post(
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

export function getPostXAmzTargetLogs20140328UntagLogGroupKey() {
  return [
    '#X-Amz-Target=Logs_20140328.UntagLogGroup',
    '/#X-Amz-Target=Logs_20140328.UntagLogGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328UntagLogGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328UntagLogGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagLogGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.UntagLogGroup'].post(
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

export function getPostXAmzTargetLogs20140328UntagResourceKey() {
  return [
    '#X-Amz-Target=Logs_20140328.UntagResource',
    '/#X-Amz-Target=Logs_20140328.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetLogs20140328UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetLogs20140328UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Logs_20140328.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Logs_20140328.UntagResource'].post(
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
