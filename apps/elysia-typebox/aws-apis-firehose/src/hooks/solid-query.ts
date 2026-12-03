import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetFirehose20150804CreateDeliveryStreamKey() {
  return ['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream'] as const
}

export function getXAmzTargetFirehose20150804DeleteDeliveryStreamKey() {
  return ['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream'] as const
}

export function getXAmzTargetFirehose20150804DescribeDeliveryStreamKey() {
  return ['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream'] as const
}

export function getXAmzTargetFirehose20150804ListDeliveryStreamsKey() {
  return ['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams'] as const
}

export function getXAmzTargetFirehose20150804ListTagsForDeliveryStreamKey() {
  return ['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream'] as const
}

export function getXAmzTargetFirehose20150804PutRecordKey() {
  return ['#X-Amz-Target=Firehose_20150804.PutRecord'] as const
}

export function getXAmzTargetFirehose20150804PutRecordBatchKey() {
  return ['#X-Amz-Target=Firehose_20150804.PutRecordBatch'] as const
}

export function getXAmzTargetFirehose20150804StartDeliveryStreamEncryptionKey() {
  return ['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption'] as const
}

export function getXAmzTargetFirehose20150804StopDeliveryStreamEncryptionKey() {
  return ['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption'] as const
}

export function getXAmzTargetFirehose20150804TagDeliveryStreamKey() {
  return ['#X-Amz-Target=Firehose_20150804.TagDeliveryStream'] as const
}

export function getXAmzTargetFirehose20150804UntagDeliveryStreamKey() {
  return ['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream'] as const
}

export function getXAmzTargetFirehose20150804UpdateDestinationKey() {
  return ['#X-Amz-Target=Firehose_20150804.UpdateDestination'] as const
}

export function getPostXAmzTargetFirehose20150804CreateDeliveryStreamMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.CreateDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.CreateDeliveryStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804CreateDeliveryStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804CreateDeliveryStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.CreateDeliveryStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804CreateDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']>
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804CreateDeliveryStreamMutationOptions<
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

export function getPostXAmzTargetFirehose20150804DeleteDeliveryStreamMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804DeleteDeliveryStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804DeleteDeliveryStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804DeleteDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']>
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804DeleteDeliveryStreamMutationOptions<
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

export function getPostXAmzTargetFirehose20150804DescribeDeliveryStreamMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804DescribeDeliveryStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804DescribeDeliveryStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804DescribeDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']>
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804DescribeDeliveryStreamMutationOptions<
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

export function getPostXAmzTargetFirehose20150804ListDeliveryStreamsMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.ListDeliveryStreams',
    '/#X-Amz-Target=Firehose_20150804.ListDeliveryStreams',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804ListDeliveryStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804ListDeliveryStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.ListDeliveryStreams'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804ListDeliveryStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']>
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804ListDeliveryStreamsMutationOptions<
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

export function getPostXAmzTargetFirehose20150804ListTagsForDeliveryStreamMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804ListTagsForDeliveryStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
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
          (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804ListTagsForDeliveryStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804ListTagsForDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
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
      getPostXAmzTargetFirehose20150804ListTagsForDeliveryStreamMutationOptions<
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

export function getPostXAmzTargetFirehose20150804PutRecordMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.PutRecord',
    '/#X-Amz-Target=Firehose_20150804.PutRecord',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804PutRecordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804PutRecordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Firehose_20150804.PutRecord'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804PutRecord<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804PutRecordMutationOptions<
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

export function getPostXAmzTargetFirehose20150804PutRecordBatchMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.PutRecordBatch',
    '/#X-Amz-Target=Firehose_20150804.PutRecordBatch',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804PutRecordBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804PutRecordBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Firehose_20150804.PutRecordBatch'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804PutRecordBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804PutRecordBatchMutationOptions<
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

export function getPostXAmzTargetFirehose20150804StartDeliveryStreamEncryptionMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption',
    '/#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804StartDeliveryStreamEncryptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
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
          (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804StartDeliveryStreamEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804StartDeliveryStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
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
      getPostXAmzTargetFirehose20150804StartDeliveryStreamEncryptionMutationOptions<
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

export function getPostXAmzTargetFirehose20150804StopDeliveryStreamEncryptionMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption',
    '/#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804StopDeliveryStreamEncryptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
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
          (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804StopDeliveryStreamEncryptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804StopDeliveryStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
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
      getPostXAmzTargetFirehose20150804StopDeliveryStreamEncryptionMutationOptions<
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

export function getPostXAmzTargetFirehose20150804TagDeliveryStreamMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.TagDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.TagDeliveryStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804TagDeliveryStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804TagDeliveryStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.TagDeliveryStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804TagDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']>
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804TagDeliveryStreamMutationOptions<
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

export function getPostXAmzTargetFirehose20150804UntagDeliveryStreamMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.UntagDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.UntagDeliveryStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804UntagDeliveryStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804UntagDeliveryStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.UntagDeliveryStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804UntagDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']>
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804UntagDeliveryStreamMutationOptions<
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

export function getPostXAmzTargetFirehose20150804UpdateDestinationMutationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.UpdateDestination',
    '/#X-Amz-Target=Firehose_20150804.UpdateDestination',
    'POST',
  ] as const
}

export function getPostXAmzTargetFirehose20150804UpdateDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetFirehose20150804UpdateDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Firehose_20150804.UpdateDestination'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetFirehose20150804UpdateDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']>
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
                (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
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
    const mutationDefaults = getPostXAmzTargetFirehose20150804UpdateDestinationMutationOptions<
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
