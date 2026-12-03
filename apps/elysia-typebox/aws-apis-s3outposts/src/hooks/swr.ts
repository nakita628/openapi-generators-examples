import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getS3OutpostsKey() {
  return ['S3Outposts'] as const
}

export function getPostS3OutpostsCreateEndpointKey() {
  return ['S3Outposts', '/S3Outposts/CreateEndpoint', 'POST'] as const
}

export function usePostS3OutpostsCreateEndpoint<
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.CreateEndpoint.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.CreateEndpoint.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[0]
      options?: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostS3OutpostsCreateEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.S3Outposts.CreateEndpoint.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[0]
        options?: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[0]
            options?: Parameters<typeof client.S3Outposts.CreateEndpoint.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.S3Outposts.CreateEndpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteS3OutpostsDeleteEndpointEndpointIdOutpostIdKey() {
  return ['S3Outposts', '/S3Outposts/DeleteEndpoint#endpointId&outpostId', 'DELETE'] as const
}

export function useDeleteS3OutpostsDeleteEndpointEndpointIdOutpostId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
      >[0]
      options: Parameters<
        (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteS3OutpostsDeleteEndpointEndpointIdOutpostIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
        >[0]
        options: Parameters<
          (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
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
            body?: Parameters<
              (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
            >[0]
            options: Parameters<
              (typeof client.S3Outposts)['DeleteEndpoint#endpointId&outpostId']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.S3Outposts[
          'DeleteEndpoint#endpointId&outpostId'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetS3OutpostsListEndpointsKey(
  options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['S3Outposts', '/S3Outposts/ListEndpoints', keyArgs] as const
}

export function useGetS3OutpostsListEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3OutpostsListEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.S3Outposts.ListEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetS3OutpostsListEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.S3Outposts.ListEndpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3OutpostsListEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.S3Outposts.ListEndpoints.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.S3Outposts.ListEndpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetS3OutpostsListOutpostsWithS3Key(
  options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['S3Outposts', '/S3Outposts/ListOutpostsWithS3', keyArgs] as const
}

export function useGetS3OutpostsListOutpostsWithS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3OutpostsListOutpostsWithS3Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.S3Outposts.ListOutpostsWithS3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetS3OutpostsListOutpostsWithS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.S3Outposts.ListOutpostsWithS3.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3OutpostsListOutpostsWithS3Key(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.S3Outposts.ListOutpostsWithS3.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.S3Outposts.ListOutpostsWithS3.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetS3OutpostsListSharedEndpointsOutpostIdKey(
  options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['S3Outposts', '/S3Outposts/ListSharedEndpoints#outpostId', keyArgs] as const
}

export function useGetS3OutpostsListSharedEndpointsOutpostId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3OutpostsListSharedEndpointsOutpostIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.S3Outposts['ListSharedEndpoints#outpostId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetS3OutpostsListSharedEndpointsOutpostId<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetS3OutpostsListSharedEndpointsOutpostIdKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.S3Outposts)['ListSharedEndpoints#outpostId']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.S3Outposts['ListSharedEndpoints#outpostId'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
