import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetTimestream20181101CancelQueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CancelQuery',
    '/#X-Amz-Target=Timestream_20181101.CancelQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101CancelQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101CancelQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.CancelQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101CancelQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CancelQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101CancelQueryMutationOptions<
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

export function getPostXAmzTargetTimestream20181101CreateScheduledQueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.CreateScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.CreateScheduledQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101CreateScheduledQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101CreateScheduledQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.CreateScheduledQuery'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101CreateScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.CreateScheduledQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101CreateScheduledQueryMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DeleteScheduledQueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DeleteScheduledQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DeleteScheduledQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DeleteScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101DeleteScheduledQueryMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DescribeEndpointsMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    '/#X-Amz-Target=Timestream_20181101.DescribeEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DescribeEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DescribeEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.DescribeEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DescribeEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeEndpoints']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101DescribeEndpointsMutationOptions<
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

export function getPostXAmzTargetTimestream20181101DescribeScheduledQueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101DescribeScheduledQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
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
          (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101DescribeScheduledQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101DescribeScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.DescribeScheduledQuery']['post']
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
      getPostXAmzTargetTimestream20181101DescribeScheduledQueryMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ExecuteScheduledQueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ExecuteScheduledQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ExecuteScheduledQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ExecuteScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery']['post']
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
      getPostXAmzTargetTimestream20181101ExecuteScheduledQueryMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ListScheduledQueriesMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
    '/#X-Amz-Target=Timestream_20181101.ListScheduledQueries',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ListScheduledQueriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ListScheduledQueriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.ListScheduledQueries'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ListScheduledQueries<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListScheduledQueries']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101ListScheduledQueriesMutationOptions<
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

export function getPostXAmzTargetTimestream20181101ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    '/#X-Amz-Target=Timestream_20181101.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetTimestream20181101PrepareQueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.PrepareQuery',
    '/#X-Amz-Target=Timestream_20181101.PrepareQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101PrepareQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101PrepareQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.PrepareQuery'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101PrepareQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.PrepareQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101PrepareQueryMutationOptions<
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

export function getPostXAmzTargetTimestream20181101QueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.Query',
    '/#X-Amz-Target=Timestream_20181101.Query',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101QueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101QueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.Query'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101Query<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.Query']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101QueryMutationOptions<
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

export function getPostXAmzTargetTimestream20181101TagResourceMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.TagResource',
    '/#X-Amz-Target=Timestream_20181101.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101TagResourceMutationOptions<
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

export function getPostXAmzTargetTimestream20181101UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UntagResource',
    '/#X-Amz-Target=Timestream_20181101.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Timestream_20181101.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101UntagResourceMutationOptions<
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

export function getPostXAmzTargetTimestream20181101UpdateScheduledQueryMutationKey() {
  return [
    '#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery',
    '/#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery',
    'POST',
  ] as const
}

export function getPostXAmzTargetTimestream20181101UpdateScheduledQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetTimestream20181101UpdateScheduledQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetTimestream20181101UpdateScheduledQuery<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']>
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
                (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery']['post']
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
    const mutationDefaults = getPostXAmzTargetTimestream20181101UpdateScheduledQueryMutationOptions<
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
