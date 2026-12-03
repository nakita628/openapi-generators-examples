import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getThingsKey() {
  return ['things'] as const
}

export function getThingsThingNameJobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.things>['jobs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'things',
    '/things/{thingName}/jobs/{jobId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getThingsThingNameJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.things>['jobs']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  return {
    queryKey: computed(() => getThingsThingNameJobsJobIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .things(toValue(params))
        .jobs(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useThingsThingNameJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.things>['jobs']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThingsThingNameJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThingsThingNameJobsJobIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .things(toValue(params))
          .jobs(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostThingsThingNameJobsJobIdMutationKey() {
  return ['things', '/things/{thingName}/jobs/{jobId}', 'POST'] as const
}

export function getPostThingsThingNameJobsJobIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.things>['jobs']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostThingsThingNameJobsJobIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .things(toValue(params))
        .jobs(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostThingsThingNameJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.things>['jobs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>[1]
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
  const mutationDefaults = getPostThingsThingNameJobsJobIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getThingsThingNameJobsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
) {
  return ['things', '/things/{thingName}/jobs', toValue(params)] as const
}

export function getThingsThingNameJobsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0],
) {
  return {
    queryKey: computed(() => getThingsThingNameJobsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .things(toValue(params))
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useThingsThingNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getThingsThingNameJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getThingsThingNameJobsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .things(toValue(params))
          .jobs.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutThingsThingNameJobsNextMutationKey() {
  return ['things', '/things/{thingName}/jobs/$next', 'PUT'] as const
}

export function getPutThingsThingNameJobsNextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[0]
      options?: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutThingsThingNameJobsNextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.things(toValue(params)).jobs.$next.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutThingsThingNameJobsNext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.things>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[0]
            options?: Parameters<ReturnType<typeof client.things>['jobs']['$next']['put']>[1]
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
  const mutationDefaults = getPutThingsThingNameJobsNextMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
