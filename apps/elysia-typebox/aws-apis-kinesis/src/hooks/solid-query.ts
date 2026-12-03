import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetKinesis20131202AddTagsToStreamMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.AddTagsToStream',
    '/#X-Amz-Target=Kinesis_20131202.AddTagsToStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202AddTagsToStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202AddTagsToStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.AddTagsToStream'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202AddTagsToStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.AddTagsToStream']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202AddTagsToStreamMutationOptions<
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

export function getPostXAmzTargetKinesis20131202CreateStreamMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.CreateStream',
    '/#X-Amz-Target=Kinesis_20131202.CreateStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202CreateStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202CreateStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.CreateStream'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202CreateStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.CreateStream']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202CreateStreamMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod',
    '/#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
      >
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DecreaseStreamRetentionPeriod']['post']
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
      getPostXAmzTargetKinesis20131202DecreaseStreamRetentionPeriodMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DeleteStreamMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DeleteStream',
    '/#X-Amz-Target=Kinesis_20131202.DeleteStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DeleteStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DeleteStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.DeleteStream'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DeleteStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeleteStream']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202DeleteStreamMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DeregisterStreamConsumerMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer',
    '/#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DeregisterStreamConsumerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DeregisterStreamConsumerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DeregisterStreamConsumer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DeregisterStreamConsumer']['post']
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
      getPostXAmzTargetKinesis20131202DeregisterStreamConsumerMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DescribeLimitsMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeLimits',
    '/#X-Amz-Target=Kinesis_20131202.DescribeLimits',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DescribeLimitsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DescribeLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.DescribeLimits'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DescribeLimits<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeLimits']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202DescribeLimitsMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DescribeStreamMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeStream',
    '/#X-Amz-Target=Kinesis_20131202.DescribeStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DescribeStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DescribeStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.DescribeStream'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DescribeStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStream']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202DescribeStreamMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DescribeStreamConsumerMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer',
    '/#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DescribeStreamConsumerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DescribeStreamConsumerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DescribeStreamConsumer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamConsumer']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202DescribeStreamConsumerMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DescribeStreamSummaryMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary',
    '/#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DescribeStreamSummaryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DescribeStreamSummaryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DescribeStreamSummary<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DescribeStreamSummary']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202DescribeStreamSummaryMutationOptions<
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

export function getPostXAmzTargetKinesis20131202DisableEnhancedMonitoringMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring',
    '/#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202DisableEnhancedMonitoringMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202DisableEnhancedMonitoringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202DisableEnhancedMonitoring<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
      >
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.DisableEnhancedMonitoring']['post']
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
      getPostXAmzTargetKinesis20131202DisableEnhancedMonitoringMutationOptions<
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

export function getPostXAmzTargetKinesis20131202EnableEnhancedMonitoringMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
    '/#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202EnableEnhancedMonitoringMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202EnableEnhancedMonitoringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202EnableEnhancedMonitoring<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.EnableEnhancedMonitoring']['post']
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
      getPostXAmzTargetKinesis20131202EnableEnhancedMonitoringMutationOptions<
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

export function getPostXAmzTargetKinesis20131202GetRecordsMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.GetRecords',
    '/#X-Amz-Target=Kinesis_20131202.GetRecords',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202GetRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202GetRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.GetRecords'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202GetRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetRecords']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202GetRecordsMutationOptions<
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

export function getPostXAmzTargetKinesis20131202GetShardIteratorMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.GetShardIterator',
    '/#X-Amz-Target=Kinesis_20131202.GetShardIterator',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202GetShardIteratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202GetShardIteratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.GetShardIterator'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202GetShardIterator<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.GetShardIterator']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202GetShardIteratorMutationOptions<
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

export function getPostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod',
    '/#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriod<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
      >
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.IncreaseStreamRetentionPeriod']['post']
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
      getPostXAmzTargetKinesis20131202IncreaseStreamRetentionPeriodMutationOptions<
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

export function getPostXAmzTargetKinesis20131202ListShardsMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListShards',
    '/#X-Amz-Target=Kinesis_20131202.ListShards',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202ListShardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202ListShardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.ListShards'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202ListShards<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListShards']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202ListShardsMutationOptions<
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

export function getPostXAmzTargetKinesis20131202ListStreamConsumersMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListStreamConsumers',
    '/#X-Amz-Target=Kinesis_20131202.ListStreamConsumers',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202ListStreamConsumersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202ListStreamConsumersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.ListStreamConsumers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202ListStreamConsumers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreamConsumers']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202ListStreamConsumersMutationOptions<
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

export function getPostXAmzTargetKinesis20131202ListStreamsMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListStreams',
    '/#X-Amz-Target=Kinesis_20131202.ListStreams',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202ListStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202ListStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.ListStreams'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202ListStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListStreams']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202ListStreamsMutationOptions<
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

export function getPostXAmzTargetKinesis20131202ListTagsForStreamMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.ListTagsForStream',
    '/#X-Amz-Target=Kinesis_20131202.ListTagsForStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202ListTagsForStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202ListTagsForStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.ListTagsForStream'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202ListTagsForStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.ListTagsForStream']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202ListTagsForStreamMutationOptions<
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

export function getPostXAmzTargetKinesis20131202MergeShardsMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.MergeShards',
    '/#X-Amz-Target=Kinesis_20131202.MergeShards',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202MergeShardsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202MergeShardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.MergeShards'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202MergeShards<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.MergeShards']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202MergeShardsMutationOptions<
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

export function getPostXAmzTargetKinesis20131202PutRecordMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.PutRecord',
    '/#X-Amz-Target=Kinesis_20131202.PutRecord',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202PutRecordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202PutRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.PutRecord'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202PutRecord<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecord']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202PutRecordMutationOptions<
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

export function getPostXAmzTargetKinesis20131202PutRecordsMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.PutRecords',
    '/#X-Amz-Target=Kinesis_20131202.PutRecords',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202PutRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202PutRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.PutRecords'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202PutRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.PutRecords']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202PutRecordsMutationOptions<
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

export function getPostXAmzTargetKinesis20131202RegisterStreamConsumerMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer',
    '/#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202RegisterStreamConsumerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202RegisterStreamConsumerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202RegisterStreamConsumer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RegisterStreamConsumer']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202RegisterStreamConsumerMutationOptions<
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

export function getPostXAmzTargetKinesis20131202RemoveTagsFromStreamMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream',
    '/#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202RemoveTagsFromStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202RemoveTagsFromStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202RemoveTagsFromStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.RemoveTagsFromStream']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202RemoveTagsFromStreamMutationOptions<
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

export function getPostXAmzTargetKinesis20131202SplitShardMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.SplitShard',
    '/#X-Amz-Target=Kinesis_20131202.SplitShard',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202SplitShardMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202SplitShardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.SplitShard'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202SplitShard<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.SplitShard']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202SplitShardMutationOptions<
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

export function getPostXAmzTargetKinesis20131202StartStreamEncryptionMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.StartStreamEncryption',
    '/#X-Amz-Target=Kinesis_20131202.StartStreamEncryption',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202StartStreamEncryptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202StartStreamEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.StartStreamEncryption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202StartStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StartStreamEncryption']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202StartStreamEncryptionMutationOptions<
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

export function getPostXAmzTargetKinesis20131202StopStreamEncryptionMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.StopStreamEncryption',
    '/#X-Amz-Target=Kinesis_20131202.StopStreamEncryption',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202StopStreamEncryptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202StopStreamEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Kinesis_20131202.StopStreamEncryption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202StopStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']>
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
                (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.StopStreamEncryption']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202StopStreamEncryptionMutationOptions<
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

export function getPostXAmzTargetKinesis20131202UpdateShardCountMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.UpdateShardCount',
    '/#X-Amz-Target=Kinesis_20131202.UpdateShardCount',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202UpdateShardCountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202UpdateShardCountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.UpdateShardCount'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202UpdateShardCount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateShardCount']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202UpdateShardCountMutationOptions<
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

export function getPostXAmzTargetKinesis20131202UpdateStreamModeMutationKey() {
  return [
    '#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
    '/#X-Amz-Target=Kinesis_20131202.UpdateStreamMode',
    'POST',
  ] as const
}

export function getPostXAmzTargetKinesis20131202UpdateStreamModeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetKinesis20131202UpdateStreamModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetKinesis20131202UpdateStreamMode<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Kinesis_20131202.UpdateStreamMode']['post']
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
    const mutationDefaults = getPostXAmzTargetKinesis20131202UpdateStreamModeMutationOptions<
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
