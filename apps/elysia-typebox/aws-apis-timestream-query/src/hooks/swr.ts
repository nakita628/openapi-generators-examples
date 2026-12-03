import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetTimestream20181101CancelQueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.CancelQuery'] as const
}

export function getXAmzTargetTimestream20181101CreateScheduledQueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery'] as const
}

export function getXAmzTargetTimestream20181101DeleteScheduledQueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery'] as const
}

export function getXAmzTargetTimestream20181101DescribeEndpointsKey() {
  return ['#X-Amz-Target=Timestream_20181101.DescribeEndpoints'] as const
}

export function getXAmzTargetTimestream20181101DescribeScheduledQueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery'] as const
}

export function getXAmzTargetTimestream20181101ExecuteScheduledQueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery'] as const
}

export function getXAmzTargetTimestream20181101ListScheduledQueriesKey() {
  return ['#X-Amz-Target=Timestream_20181101.ListScheduledQueries'] as const
}

export function getXAmzTargetTimestream20181101ListTagsForResourceKey() {
  return ['#X-Amz-Target=Timestream_20181101.ListTagsForResource'] as const
}

export function getXAmzTargetTimestream20181101PrepareQueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.PrepareQuery'] as const
}

export function getXAmzTargetTimestream20181101QueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.Query'] as const
}

export function getXAmzTargetTimestream20181101TagResourceKey() {
  return ['#X-Amz-Target=Timestream_20181101.TagResource'] as const
}

export function getXAmzTargetTimestream20181101UntagResourceKey() {
  return ['#X-Amz-Target=Timestream_20181101.UntagResource'] as const
}

export function getXAmzTargetTimestream20181101UpdateScheduledQueryKey() {
  return ['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery'] as const
}

export function getPostXAmzTargetTimestream20181101CancelQueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CancelQuery',
    '/#X-Amz-Target=Timestream_20181101.CancelQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101CancelQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101CancelQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.CancelQuery'].post(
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

export function getPostXAmzTargetTimestream20181101CreateScheduledQueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.CreateScheduledQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101CreateScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101CreateScheduledQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.CreateScheduledQuery'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101DeleteScheduledQueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DeleteScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DeleteScheduledQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101DescribeEndpointsKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    '/#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DescribeEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DescribeEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101DescribeScheduledQueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101DescribeScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101DescribeScheduledQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101ExecuteScheduledQueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ExecuteScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ExecuteScheduledQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101ListScheduledQueriesKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
    '/#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ListScheduledQueries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ListScheduledQueriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.ListScheduledQueries'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101PrepareQueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.PrepareQuery',
    '/#X-Amz-Target=Timestream_20181101.PrepareQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101PrepareQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101PrepareQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.PrepareQuery'].post(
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

export function getPostXAmzTargetTimestream20181101QueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.Query',
    '/#X-Amz-Target=Timestream_20181101.Query',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101Query<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101QueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.Query'].post(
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

export function getPostXAmzTargetTimestream20181101TagResourceKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.TagResource',
    '/#X-Amz-Target=Timestream_20181101.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Timestream_20181101.TagResource'].post(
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

export function getPostXAmzTargetTimestream20181101UntagResourceKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UntagResource',
    '/#X-Amz-Target=Timestream_20181101.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetTimestream20181101UpdateScheduledQueryKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery',
    'POST',
  ] as const
}

export function usePostXAmzTargetTimestream20181101UpdateScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetTimestream20181101UpdateScheduledQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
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
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
