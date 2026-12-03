import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetKinesis20131202AddTagsToStreamKey() {
  return ['#X-Amz-Target=Kinesis_20131202.AddTagsToStream'] as const
}

export function getXAmzTargetKinesis20131202CreateStreamKey() {
  return ['#X-Amz-Target=Kinesis_20131202.CreateStream'] as const
}

export function getXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod'] as const
}

export function getXAmzTargetKinesis20131202DeleteStreamKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DeleteStream'] as const
}

export function getXAmzTargetKinesis20131202DeregisterStreamConsumerKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer'] as const
}

export function getXAmzTargetKinesis20131202DescribeLimitsKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DescribeLimits'] as const
}

export function getXAmzTargetKinesis20131202DescribeStreamKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DescribeStream'] as const
}

export function getXAmzTargetKinesis20131202DescribeStreamConsumerKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer'] as const
}

export function getXAmzTargetKinesis20131202DescribeStreamSummaryKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary'] as const
}

export function getXAmzTargetKinesis20131202DisableEnhancedMonitoringKey() {
  return ['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring'] as const
}

export function getXAmzTargetKinesis20131202EnableEnhancedMonitoringKey() {
  return ['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring'] as const
}

export function getXAmzTargetKinesis20131202GetRecordsKey() {
  return ['#X-Amz-Target=Kinesis_20131202.GetRecords'] as const
}

export function getXAmzTargetKinesis20131202GetShardIteratorKey() {
  return ['#X-Amz-Target=Kinesis_20131202.GetShardIterator'] as const
}

export function getXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodKey() {
  return ['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod'] as const
}

export function getXAmzTargetKinesis20131202ListShardsKey() {
  return ['#X-Amz-Target=Kinesis_20131202.ListShards'] as const
}

export function getXAmzTargetKinesis20131202ListStreamConsumersKey() {
  return ['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers'] as const
}

export function getXAmzTargetKinesis20131202ListStreamsKey() {
  return ['#X-Amz-Target=Kinesis_20131202.ListStreams'] as const
}

export function getXAmzTargetKinesis20131202ListTagsForStreamKey() {
  return ['#X-Amz-Target=Kinesis_20131202.ListTagsForStream'] as const
}

export function getXAmzTargetKinesis20131202MergeShardsKey() {
  return ['#X-Amz-Target=Kinesis_20131202.MergeShards'] as const
}

export function getXAmzTargetKinesis20131202PutRecordKey() {
  return ['#X-Amz-Target=Kinesis_20131202.PutRecord'] as const
}

export function getXAmzTargetKinesis20131202PutRecordsKey() {
  return ['#X-Amz-Target=Kinesis_20131202.PutRecords'] as const
}

export function getXAmzTargetKinesis20131202RegisterStreamConsumerKey() {
  return ['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer'] as const
}

export function getXAmzTargetKinesis20131202RemoveTagsFromStreamKey() {
  return ['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream'] as const
}

export function getXAmzTargetKinesis20131202SplitShardKey() {
  return ['#X-Amz-Target=Kinesis_20131202.SplitShard'] as const
}

export function getXAmzTargetKinesis20131202StartStreamEncryptionKey() {
  return ['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption'] as const
}

export function getXAmzTargetKinesis20131202StopStreamEncryptionKey() {
  return ['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption'] as const
}

export function getXAmzTargetKinesis20131202UpdateShardCountKey() {
  return ['#X-Amz-Target=Kinesis_20131202.UpdateShardCount'] as const
}

export function getXAmzTargetKinesis20131202UpdateStreamModeKey() {
  return ['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode'] as const
}

export function getPostXAmzTargetKinesis20131202AddTagsToStreamKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.AddTagsToStream',
    '/#X-Amz-Target=Kinesis_20131202.AddTagsToStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202AddTagsToStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202AddTagsToStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.AddTagsToStream'].post(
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

export function getPostXAmzTargetKinesis20131202CreateStreamKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.CreateStream',
    '/#X-Amz-Target=Kinesis_20131202.CreateStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202CreateStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202CreateStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.CreateStream'].post(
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

export function getPostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod',
    '/#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202DeleteStreamKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DeleteStream',
    '/#X-Amz-Target=Kinesis_20131202.DeleteStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DeleteStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DeleteStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.DeleteStream'].post(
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

export function getPostXAmzTargetKinesis20131202DeregisterStreamConsumerKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer',
    '/#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DeregisterStreamConsumer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DeregisterStreamConsumerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202DescribeLimitsKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeLimits',
    '/#X-Amz-Target=Kinesis_20131202.DescribeLimits',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DescribeLimits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DescribeLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.DescribeLimits'].post(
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

export function getPostXAmzTargetKinesis20131202DescribeStreamKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeStream',
    '/#X-Amz-Target=Kinesis_20131202.DescribeStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DescribeStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DescribeStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.DescribeStream'].post(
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

export function getPostXAmzTargetKinesis20131202DescribeStreamConsumerKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer',
    '/#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DescribeStreamConsumer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DescribeStreamConsumerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202DescribeStreamSummaryKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary',
    '/#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DescribeStreamSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DescribeStreamSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202DisableEnhancedMonitoringKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring',
    '/#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202DisableEnhancedMonitoring<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202DisableEnhancedMonitoringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202EnableEnhancedMonitoringKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
    '/#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202EnableEnhancedMonitoring<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202EnableEnhancedMonitoringKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202GetRecordsKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.GetRecords',
    '/#X-Amz-Target=Kinesis_20131202.GetRecords',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202GetRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202GetRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.GetRecords'].post(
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

export function getPostXAmzTargetKinesis20131202GetShardIteratorKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.GetShardIterator',
    '/#X-Amz-Target=Kinesis_20131202.GetShardIterator',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202GetShardIterator<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202GetShardIteratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.GetShardIterator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod',
    '/#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202ListShardsKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListShards',
    '/#X-Amz-Target=Kinesis_20131202.ListShards',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202ListShards<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202ListShardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.ListShards'].post(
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

export function getPostXAmzTargetKinesis20131202ListStreamConsumersKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListStreamConsumers',
    '/#X-Amz-Target=Kinesis_20131202.ListStreamConsumers',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202ListStreamConsumers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202ListStreamConsumersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.ListStreamConsumers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202ListStreamsKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListStreams',
    '/#X-Amz-Target=Kinesis_20131202.ListStreams',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202ListStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202ListStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.ListStreams'].post(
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

export function getPostXAmzTargetKinesis20131202ListTagsForStreamKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListTagsForStream',
    '/#X-Amz-Target=Kinesis_20131202.ListTagsForStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202ListTagsForStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202ListTagsForStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.ListTagsForStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202MergeShardsKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.MergeShards',
    '/#X-Amz-Target=Kinesis_20131202.MergeShards',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202MergeShards<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202MergeShardsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.MergeShards'].post(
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

export function getPostXAmzTargetKinesis20131202PutRecordKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.PutRecord',
    '/#X-Amz-Target=Kinesis_20131202.PutRecord',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202PutRecord<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202PutRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.PutRecord'].post(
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

export function getPostXAmzTargetKinesis20131202PutRecordsKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.PutRecords',
    '/#X-Amz-Target=Kinesis_20131202.PutRecords',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202PutRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202PutRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.PutRecords'].post(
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

export function getPostXAmzTargetKinesis20131202RegisterStreamConsumerKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer',
    '/#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202RegisterStreamConsumer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202RegisterStreamConsumerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202RemoveTagsFromStreamKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream',
    '/#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202RemoveTagsFromStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202RemoveTagsFromStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202SplitShardKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.SplitShard',
    '/#X-Amz-Target=Kinesis_20131202.SplitShard',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202SplitShard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202SplitShardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.SplitShard'].post(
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

export function getPostXAmzTargetKinesis20131202StartStreamEncryptionKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.StartStreamEncryption',
    '/#X-Amz-Target=Kinesis_20131202.StartStreamEncryption',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202StartStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202StartStreamEncryptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.StartStreamEncryption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202StopStreamEncryptionKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.StopStreamEncryption',
    '/#X-Amz-Target=Kinesis_20131202.StopStreamEncryption',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202StopStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202StopStreamEncryptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.StopStreamEncryption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202UpdateShardCountKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.UpdateShardCount',
    '/#X-Amz-Target=Kinesis_20131202.UpdateShardCount',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202UpdateShardCount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202UpdateShardCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.UpdateShardCount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetKinesis20131202UpdateStreamModeKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
    '/#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
    'POST',
  ] as const
}

export function usePostXAmzTargetKinesis20131202UpdateStreamMode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetKinesis20131202UpdateStreamModeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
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
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Kinesis_20131202.UpdateStreamMode'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
