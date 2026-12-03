import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getThingsKey() {
  return ['things'] as const
}

export function getThingsThingNameJobsJobIdQueryKey(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['things', '/things/{thingName}/jobs/{jobId}', params, params2, keyArgs] as const
}

export function getThingsThingNameJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNameJobsJobIdQueryKey>
  >({
    queryKey: getThingsThingNameJobsJobIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        .jobs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createThingsThingNameJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.things>[0],
  params2: () => Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThingsThingNameJobsJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.things>['jobs']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThingsThingNameJobsJobIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.things>[0],
  params2: Parameters<ReturnType<typeof client.things>['jobs']>[0],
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
      const { data, error } = await client.things(params).jobs(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostThingsThingNameJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.things>['jobs']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.things>[0],
  params2: () => Parameters<ReturnType<typeof client.things>['jobs']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostThingsThingNameJobsJobIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getThingsThingNameJobsQueryKey(params: Parameters<typeof client.things>[0]) {
  return ['things', '/things/{thingName}/jobs', params] as const
}

export function getThingsThingNameJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.things>[0],
  options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getThingsThingNameJobsQueryKey>
  >({
    queryKey: getThingsThingNameJobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .things(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createThingsThingNameJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.things>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getThingsThingNameJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.things>['jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getThingsThingNameJobsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.things>[0]) {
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
      const { data, error } = await client.things(params).jobs.$next.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutThingsThingNameJobsNext<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.things>['jobs']['$next']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.things>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutThingsThingNameJobsNextMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
