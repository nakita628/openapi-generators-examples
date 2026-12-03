import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getThingsKey() {
  return ['things'] as const
}

export function getGetThingsThingNameJobsJobIdKey(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/jobs/{jobId}', params, params2, keyArgs] as const
}

export function useGetThingsThingNameJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingNameJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsJobIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostThingsThingNameJobsJobIdKey() {
  return ['things', '/things/{thingName}/jobs/{jobId}', 'POST'] as const
}

export function usePostThingsThingNameJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostThingsThingNameJobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .things(params)
          .jobs(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetThingsThingNameJobsKey(params: Parameters<typeof client.things>[0]) {
  return ['things', '/things/{thingName}/jobs', params] as const
}

export function useGetThingsThingNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetThingsThingNameJobs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetThingsThingNameJobsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.things(params).jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutThingsThingNameJobsNextKey() {
  return ['things', '/things/{thingName}/jobs/$next', 'PUT'] as const
}

export function usePutThingsThingNameJobsNext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[0]
        options?: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutThingsThingNameJobsNextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[0]
        options?: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[0]
            options?: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.things(params).jobs.$next.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
