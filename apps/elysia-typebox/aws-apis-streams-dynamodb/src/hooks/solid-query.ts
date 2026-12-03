import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetDynamoDBStreams20120810DescribeStreamMutationKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream',
    '/#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDBStreams20120810DescribeStreamMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDBStreams20120810DescribeStreamMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDBStreams20120810DescribeStream<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.DescribeStream']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDBStreams20120810DescribeStreamMutationOptions<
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

export function getPostXAmzTargetDynamoDBStreams20120810GetRecordsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
    '/#X-Amz-Target=DynamoDBStreams_20120810.GetRecords',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDBStreams20120810GetRecordsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDBStreams20120810GetRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDBStreams_20120810.GetRecords'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDBStreams20120810GetRecords<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetRecords']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDBStreams20120810GetRecordsMutationOptions<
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

export function getPostXAmzTargetDynamoDBStreams20120810GetShardIteratorMutationKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
    '/#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDBStreams20120810GetShardIteratorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDBStreams20120810GetShardIteratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDBStreams20120810GetShardIterator<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.GetShardIterator']['post']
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
      getPostXAmzTargetDynamoDBStreams20120810GetShardIteratorMutationOptions<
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

export function getPostXAmzTargetDynamoDBStreams20120810ListStreamsMutationKey() {
  return [
    '#X-Amz-Target=DynamoDBStreams_20120810.ListStreams',
    '/#X-Amz-Target=DynamoDBStreams_20120810.ListStreams',
    'POST',
  ] as const
}

export function getPostXAmzTargetDynamoDBStreams20120810ListStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetDynamoDBStreams20120810ListStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=DynamoDBStreams_20120810.ListStreams'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetDynamoDBStreams20120810ListStreams<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']>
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
                (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=DynamoDBStreams_20120810.ListStreams']['post']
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
    const mutationDefaults = getPostXAmzTargetDynamoDBStreams20120810ListStreamsMutationOptions<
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
