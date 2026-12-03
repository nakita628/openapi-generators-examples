import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
              >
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
        { mutationFn?: unknown }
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

export function getS3OutpostsListEndpointsQueryOptions(
  options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0],
) {
  return {
    queryKey: getS3OutpostsListEndpointsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.S3Outposts.ListEndpoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getS3OutpostsListEndpointsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getS3OutpostsListEndpointsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.S3Outposts.ListEndpoints.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getS3OutpostsListOutpostsWithS3QueryKey(
  options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['S3Outposts', '/S3Outposts/ListOutpostsWithS3', keyArgs] as const
}

export function getS3OutpostsListOutpostsWithS3QueryOptions(
  options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0],
) {
  return {
    queryKey: getS3OutpostsListOutpostsWithS3QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.S3Outposts.ListOutpostsWithS3.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getS3OutpostsListOutpostsWithS3QueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getS3OutpostsListOutpostsWithS3QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.S3Outposts.ListOutpostsWithS3.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getS3OutpostsListSharedEndpointsOutpostIdQueryOptions(
  options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0],
) {
  return {
    queryKey: getS3OutpostsListSharedEndpointsOutpostIdQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.S3Outposts['ListSharedEndpoints#outpostId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getS3OutpostsListSharedEndpointsOutpostIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getS3OutpostsListSharedEndpointsOutpostIdQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.S3Outposts['ListSharedEndpoints#outpostId'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
