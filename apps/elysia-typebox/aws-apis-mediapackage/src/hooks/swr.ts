import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getChannelsKey() {
  return ['channels'] as const
}

export function getHarvestJobsKey() {
  return ['harvest_jobs'] as const
}

export function getOriginEndpointsKey() {
  return ['origin_endpoints'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPutChannelsIdConfigureLogsKey() {
  return ['channels', '/channels/{id}/configure_logs', 'PUT'] as const
}

export function usePutChannelsIdConfigureLogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['configure_logs']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['configure_logs']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsIdConfigureLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['configure_logs']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['configure_logs']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .configure_logs.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsKey(options?: Parameters<typeof client.channels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['channels', '/channels', keyArgs] as const
}

export function useGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetChannelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.channels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostChannelsKey() {
  return ['channels', '/channels', 'POST'] as const
}

export function usePostChannels<
  TError = Exclude<Awaited<ReturnType<typeof client.channels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.channels.post>[0]
      options?: Parameters<typeof client.channels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChannelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.channels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.channels.post>[0]
        options?: Parameters<typeof client.channels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.channels.post>[0]
            options?: Parameters<typeof client.channels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHarvestJobsKey(options?: Parameters<typeof client.harvest_jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['harvest_jobs', '/harvest_jobs', keyArgs] as const
}

export function useGetHarvestJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.harvest_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHarvestJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.harvest_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHarvestJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.harvest_jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHarvestJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.harvest_jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.harvest_jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostHarvestJobsKey() {
  return ['harvest_jobs', '/harvest_jobs', 'POST'] as const
}

export function usePostHarvestJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.harvest_jobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.harvest_jobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.harvest_jobs.post>[0]
      options?: Parameters<typeof client.harvest_jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostHarvestJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.harvest_jobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.harvest_jobs.post>[0]
        options?: Parameters<typeof client.harvest_jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.harvest_jobs.post>[0]
            options?: Parameters<typeof client.harvest_jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.harvest_jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOriginEndpointsKey(
  options?: Parameters<typeof client.origin_endpoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['origin_endpoints', '/origin_endpoints', keyArgs] as const
}

export function useGetOriginEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.origin_endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOriginEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.origin_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOriginEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.origin_endpoints.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOriginEndpointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.origin_endpoints.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.origin_endpoints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOriginEndpointsKey() {
  return ['origin_endpoints', '/origin_endpoints', 'POST'] as const
}

export function usePostOriginEndpoints<
  TError = Exclude<Awaited<ReturnType<typeof client.origin_endpoints.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.origin_endpoints.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.origin_endpoints.post>[0]
      options?: Parameters<typeof client.origin_endpoints.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOriginEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.origin_endpoints.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.origin_endpoints.post>[0]
        options?: Parameters<typeof client.origin_endpoints.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.origin_endpoints.post>[0]
            options?: Parameters<typeof client.origin_endpoints.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.origin_endpoints.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetChannelsIdKey(params: Parameters<typeof client.channels>[0]) {
  return ['channels', '/channels/{id}', params] as const
}

export function useGetChannelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChannelsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetChannelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.channels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetChannelsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.channels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutChannelsIdKey() {
  return ['channels', '/channels/{id}', 'PUT'] as const
}

export function usePutChannelsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.channels>['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.channels>['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteChannelsIdKey() {
  return ['channels', '/channels/{id}', 'DELETE'] as const
}

export function useDeleteChannelsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteChannelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channels>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOriginEndpointsIdKey(params: Parameters<typeof client.origin_endpoints>[0]) {
  return ['origin_endpoints', '/origin_endpoints/{id}', params] as const
}

export function useGetOriginEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.origin_endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOriginEndpointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.origin_endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOriginEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.origin_endpoints>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOriginEndpointsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.origin_endpoints(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOriginEndpointsIdKey() {
  return ['origin_endpoints', '/origin_endpoints/{id}', 'PUT'] as const
}

export function usePutOriginEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOriginEndpointsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[0]
        options?: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[0]
            options?: Parameters<ReturnType<typeof client.origin_endpoints>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.origin_endpoints(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOriginEndpointsIdKey() {
  return ['origin_endpoints', '/origin_endpoints/{id}', 'DELETE'] as const
}

export function useDeleteOriginEndpointsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.origin_endpoints>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOriginEndpointsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.origin_endpoints>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.origin_endpoints>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.origin_endpoints(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHarvestJobsIdKey(params: Parameters<typeof client.harvest_jobs>[0]) {
  return ['harvest_jobs', '/harvest_jobs/{id}', params] as const
}

export function useGetHarvestJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.harvest_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.harvest_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHarvestJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.harvest_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHarvestJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.harvest_jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.harvest_jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetHarvestJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.harvest_jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.harvest_jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutChannelsIdCredentialsKey() {
  return ['channels', '/channels/{id}/credentials', 'PUT'] as const
}

export function usePutChannelsIdCredentials<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.channels>['credentials']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['credentials']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsIdCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.channels>['credentials']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[0]
        options?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[0]
            options?: Parameters<ReturnType<typeof client.channels>['credentials']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.channels(params).credentials.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutChannelsIdIngestEndpointsIngestEndpointIdCredentialsKey() {
  return [
    'channels',
    '/channels/{id}/ingest_endpoints/{ingest_endpoint_id}/credentials',
    'PUT',
  ] as const
}

export function usePutChannelsIdIngestEndpointsIngestEndpointIdCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.channels>[0],
  params2: Parameters<ReturnType<typeof client.channels>['ingest_endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutChannelsIdIngestEndpointsIngestEndpointIdCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.channels>['ingest_endpoints']>['credentials']['put']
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
              ReturnType<
                ReturnType<typeof client.channels>['ingest_endpoints']
              >['credentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.channels>['ingest_endpoints']
              >['credentials']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .channels(params)
          .ingest_endpoints(params2)
          .credentials.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
