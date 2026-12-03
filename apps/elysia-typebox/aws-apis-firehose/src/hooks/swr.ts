import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetFirehose20150804CreateDeliveryStreamKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.CreateDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.CreateDeliveryStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804CreateDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804CreateDeliveryStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.CreateDeliveryStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.CreateDeliveryStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804DeleteDeliveryStreamKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804DeleteDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804DeleteDeliveryStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.DeleteDeliveryStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804DescribeDeliveryStreamKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804DescribeDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804DescribeDeliveryStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.DescribeDeliveryStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804ListDeliveryStreamsKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.ListDeliveryStreams',
    '/#X-Amz-Target=Firehose_20150804.ListDeliveryStreams',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804ListDeliveryStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804ListDeliveryStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListDeliveryStreams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.ListDeliveryStreams'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804ListTagsForDeliveryStreamKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804ListTagsForDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804ListTagsForDeliveryStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804PutRecordKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.PutRecord',
    '/#X-Amz-Target=Firehose_20150804.PutRecord',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804PutRecord<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804PutRecordKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']>[1]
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecord']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Firehose_20150804.PutRecord'].post(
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

export function getPostXAmzTargetFirehose20150804PutRecordBatchKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.PutRecordBatch',
    '/#X-Amz-Target=Firehose_20150804.PutRecordBatch',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804PutRecordBatch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804PutRecordBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.PutRecordBatch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Firehose_20150804.PutRecordBatch'].post(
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

export function getPostXAmzTargetFirehose20150804StartDeliveryStreamEncryptionKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption',
    '/#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804StartDeliveryStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804StartDeliveryStreamEncryptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.StartDeliveryStreamEncryption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804StopDeliveryStreamEncryptionKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption',
    '/#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804StopDeliveryStreamEncryption<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804StopDeliveryStreamEncryptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.StopDeliveryStreamEncryption'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804TagDeliveryStreamKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.TagDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.TagDeliveryStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804TagDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804TagDeliveryStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.TagDeliveryStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.TagDeliveryStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804UntagDeliveryStreamKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.UntagDeliveryStream',
    '/#X-Amz-Target=Firehose_20150804.UntagDeliveryStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804UntagDeliveryStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804UntagDeliveryStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.UntagDeliveryStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.UntagDeliveryStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetFirehose20150804UpdateDestinationKey() {
  return [
    '#X-Amz-Target=Firehose_20150804.UpdateDestination',
    '/#X-Amz-Target=Firehose_20150804.UpdateDestination',
    'POST',
  ] as const
}

export function usePostXAmzTargetFirehose20150804UpdateDestination<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetFirehose20150804UpdateDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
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
              (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Firehose_20150804.UpdateDestination']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Firehose_20150804.UpdateDestination'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
