import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetDynamoDBStreams20120810DescribeStreamKey() {
  return ['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream'] as const
}

export function getXAmzTargetDynamoDBStreams20120810GetRecordsKey() {
  return ['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords'] as const
}

export function getXAmzTargetDynamoDBStreams20120810GetShardIteratorKey() {
  return ['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator'] as const
}

export function getXAmzTargetDynamoDBStreams20120810ListStreamsKey() {
  return ['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams'] as const
}

export function getPostXAmzTargetDynamoDBStreams20120810DescribeStreamKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream',
    '/#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDBStreams20120810DescribeStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDBStreams20120810DescribeStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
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
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDBStreams20120810GetRecordsKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
    '/#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDBStreams20120810GetRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDBStreams20120810GetRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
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
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDBStreams_20120810.GetRecords'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDBStreams20120810GetShardIteratorKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
    '/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDBStreams20120810GetShardIterator<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDBStreams20120810GetShardIteratorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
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
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetDynamoDBStreams20120810ListStreamsKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.ListStreams',
    '/#X-Amz-Target=DynamoDBStreams_20120810.ListStreams',
    'POST',
  ] as const
}

export function usePostXAmzTargetDynamoDBStreams20120810ListStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetDynamoDBStreams20120810ListStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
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
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=DynamoDBStreams_20120810.ListStreams'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
