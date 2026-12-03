import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1EventsQueryKey(options?: Parameters<typeof client.v1.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/events', keyArgs] as const
}

export function getV1EventsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EventsQueryKey>
  >({
    queryKey: getV1EventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Events<
  TData = Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.events.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.events.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1EventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.events.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EventsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1EventsInternalIDQueryKey(params: Parameters<typeof client.v1.events>[0]) {
  return ['v1', '/v1/events/{internalID}', params] as const
}

export function getV1EventsInternalIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.events>[0],
  options?: Parameters<ReturnType<typeof client.v1.events>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EventsInternalIDQueryKey>
  >({
    queryKey: getV1EventsInternalIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .events(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1EventsInternalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.events>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EventsInternalIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.events>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1EventsInternalIDQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1EventsInternalIDRunsQueryKey(params: Parameters<typeof client.v1.events>[0]) {
  return ['v1', '/v1/events/{internalID}/runs', params] as const
}

export function getV1EventsInternalIDRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.events>[0],
  options?: Parameters<ReturnType<typeof client.v1.events>['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.events>['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EventsInternalIDRunsQueryKey>
  >({
    queryKey: getV1EventsInternalIDRunsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .events(params)
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1EventsInternalIDRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.events>['runs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.events>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.events>['runs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EventsInternalIDRunsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.events>['runs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1EventsInternalIDRunsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1RunsRunIDQueryKey(params: Parameters<typeof client.v1.runs>[0]) {
  return ['v1', '/v1/runs/{runID}', params] as const
}

export function getV1RunsRunIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.runs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.runs>[0],
  options?: Parameters<ReturnType<typeof client.v1.runs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.runs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1RunsRunIDQueryKey>
  >({
    queryKey: getV1RunsRunIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .runs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1RunsRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.runs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.runs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.runs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.runs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1RunsRunIDQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.runs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1RunsRunIDQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteV1RunsRunIDMutationKey() {
  return ['v1', '/v1/runs/{runID}', 'DELETE'] as const
}

export function getDeleteV1RunsRunIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.runs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.runs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.runs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.runs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.runs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RunsRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.runs(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1RunsRunID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.runs>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.runs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.runs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.runs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.runs>['delete']>[1]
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
    const mutationDefaults = getDeleteV1RunsRunIDMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1RunsRunIDJobsQueryKey(params: Parameters<typeof client.v1.runs>[0]) {
  return ['v1', '/v1/runs/{runID}/jobs', params] as const
}

export function getV1RunsRunIDJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.runs>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.runs>['jobs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.runs>[0],
  options?: Parameters<ReturnType<typeof client.v1.runs>['jobs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.runs>['jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RunsRunIDJobsQueryKey>
  >({
    queryKey: getV1RunsRunIDJobsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .runs(params)
        .jobs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1RunsRunIDJobs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.runs>['jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.runs>['jobs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.runs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.runs>['jobs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1RunsRunIDJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.runs>['jobs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1RunsRunIDJobsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostV1SignalsMutationKey() {
  return ['v1', '/v1/signals', 'POST'] as const
}

export function getPostV1SignalsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.signals.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.signals.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.signals.post>[0]
      options?: Parameters<typeof client.v1.signals.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1SignalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.signals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Signals<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.signals.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.signals.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.signals.post>[0]
            options?: Parameters<typeof client.v1.signals.post>[1]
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
    const mutationDefaults = getPostV1SignalsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1CancellationsQueryKey() {
  return ['v1', '/v1/cancellations'] as const
}

export function getV1CancellationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cancellations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cancellations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.cancellations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cancellations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CancellationsQueryKey>
  >({
    queryKey: getV1CancellationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.cancellations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Cancellations<
  TData = Extract<Awaited<ReturnType<typeof client.v1.cancellations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cancellations.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.cancellations.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1CancellationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.cancellations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1CancellationsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1CancellationsMutationKey() {
  return ['v1', '/v1/cancellations', 'POST'] as const
}

export function getPostV1CancellationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cancellations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.cancellations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.cancellations.post>[0]
      options?: Parameters<typeof client.v1.cancellations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CancellationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cancellations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Cancellations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.cancellations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.cancellations.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.cancellations.post>[0]
            options?: Parameters<typeof client.v1.cancellations.post>[1]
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
    const mutationDefaults = getPostV1CancellationsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1CancellationsIdMutationKey() {
  return ['v1', '/v1/cancellations/{id}', 'DELETE'] as const
}

export function getDeleteV1CancellationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cancellations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.cancellations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.cancellations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.cancellations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.cancellations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CancellationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.cancellations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1CancellationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.cancellations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.cancellations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.cancellations>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.cancellations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.cancellations>['delete']>[1]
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
    const mutationDefaults = getDeleteV1CancellationsIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1WebhooksQueryKey() {
  return ['v1', '/v1/webhooks'] as const
}

export function getV1WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksQueryKey>
  >({
    queryKey: getV1WebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1WebhooksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1WebhooksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1WebhooksMutationKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function getPostV1WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.webhooks.post>[0]
            options?: Parameters<typeof client.v1.webhooks.post>[1]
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
    const mutationDefaults = getPostV1WebhooksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1WebhooksIdQueryKey(params: Parameters<typeof client.v1.webhooks>[0]) {
  return ['v1', '/v1/webhooks/{id}', params] as const
}

export function getV1WebhooksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1WebhooksIdQueryKey>
  >({
    queryKey: getV1WebhooksIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1WebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.webhooks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1WebhooksIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1WebhooksIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/{id}', 'PUT'] as const
}

export function getPutV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['put']>[1]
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
    const mutationDefaults = getPutV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.webhooks>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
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
    const mutationDefaults = getDeleteV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
