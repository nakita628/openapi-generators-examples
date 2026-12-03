import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getS3OutpostsKey() {
  return ['S3Outposts'] as const
}

export function getPostS3OutpostsCreateEndpointMutationKey() {
  return ['S3Outposts', '/S3Outposts/CreateEndpoint', 'POST'] as const
}

export function getPostS3OutpostsCreateEndpointMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.CreateEndpoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.CreateEndpoint.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[0]
      options?: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostS3OutpostsCreateEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.S3Outposts.CreateEndpoint.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostS3OutpostsCreateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.CreateEndpoint.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.S3Outposts.CreateEndpoint.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[0]
          options?: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostS3OutpostsCreateEndpointMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteS3OutpostsDeleteEndpointEndpointIdOutpostIdMutationKey() {
  return ['S3Outposts', '/S3Outposts/DeleteEndpoint#endpointId&outpostId', 'DELETE'] as const
}

export function getDeleteS3OutpostsDeleteEndpointEndpointIdOutpostIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
      >[0]
      options: Parameters<
        (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteS3OutpostsDeleteEndpointEndpointIdOutpostIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.S3Outposts['DeleteEndpoint#endpointId&outpostId'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteS3OutpostsDeleteEndpointEndpointIdOutpostId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
          >[0]
          options: Parameters<
            (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteS3OutpostsDeleteEndpointEndpointIdOutpostIdMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getS3OutpostsListEndpointsQueryKey(
  options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['S3Outposts', '/S3Outposts/ListEndpoints', keyArgs] as const
}

export function getS3OutpostsListEndpointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>['error'], null>,
>(options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getS3OutpostsListEndpointsQueryKey>
  >({
    queryKey: getS3OutpostsListEndpointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.S3Outposts.ListEndpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useS3OutpostsListEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3OutpostsListEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getS3OutpostsListEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseS3OutpostsListEndpoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3OutpostsListEndpointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getS3OutpostsListEndpointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getS3OutpostsListOutpostsWithS3QueryKey(
  options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['S3Outposts', '/S3Outposts/ListOutpostsWithS3', keyArgs] as const
}

export function getS3OutpostsListOutpostsWithS3QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getS3OutpostsListOutpostsWithS3QueryKey>
  >({
    queryKey: getS3OutpostsListOutpostsWithS3QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.S3Outposts.ListOutpostsWithS3.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useS3OutpostsListOutpostsWithS3<
  TData = Extract<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3OutpostsListOutpostsWithS3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getS3OutpostsListOutpostsWithS3QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseS3OutpostsListOutpostsWithS3<
  TData = Extract<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3OutpostsListOutpostsWithS3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getS3OutpostsListOutpostsWithS3QueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getS3OutpostsListSharedEndpointsOutpostIdQueryKey(
  options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['S3Outposts', '/S3Outposts/ListSharedEndpoints#outpostId', keyArgs] as const
}

export function getS3OutpostsListSharedEndpointsOutpostIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getS3OutpostsListSharedEndpointsOutpostIdQueryKey>
  >({
    queryKey: getS3OutpostsListSharedEndpointsOutpostIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.S3Outposts['ListSharedEndpoints#outpostId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useS3OutpostsListSharedEndpointsOutpostId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3OutpostsListSharedEndpointsOutpostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getS3OutpostsListSharedEndpointsOutpostIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseS3OutpostsListSharedEndpointsOutpostId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getS3OutpostsListSharedEndpointsOutpostIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getS3OutpostsListSharedEndpointsOutpostIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
