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

export function getPostV1ShippingTrackersBatchMutationKey() {
  return ['v1', '/v1/shipping/trackers-batch', 'POST'] as const
}

export function getPostV1ShippingTrackersBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[0]
      options?: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShippingTrackersBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipping['trackers-batch'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ShippingTrackersBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.shipping)['trackers-batch']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[0]
            options?: Parameters<(typeof client.v1.shipping)['trackers-batch']['post']>[1]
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
    const mutationDefaults = getPostV1ShippingTrackersBatchMutationOptions<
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

export function getV1ShippingTrackersQueryKey(
  options: Parameters<typeof client.v1.shipping.trackers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipping/trackers', keyArgs] as const
}

export function getV1ShippingTrackersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>['error'], null>,
>(options: Parameters<typeof client.v1.shipping.trackers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShippingTrackersQueryKey>
  >({
    queryKey: getV1ShippingTrackersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.shipping.trackers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ShippingTrackers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.shipping.trackers.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ShippingTrackersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.shipping.trackers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1ShippingTrackersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1ShippingTrackersMutationKey() {
  return ['v1', '/v1/shipping/trackers', 'POST'] as const
}

export function getPostV1ShippingTrackersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.shipping.trackers.post>[0]
      options?: Parameters<typeof client.v1.shipping.trackers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShippingTrackersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipping.trackers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1ShippingTrackers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.shipping.trackers.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.shipping.trackers.post>[0]
            options?: Parameters<typeof client.v1.shipping.trackers.post>[1]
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
    const mutationDefaults = getPostV1ShippingTrackersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1ShippingTrackersIdQueryKey(
  params: Parameters<typeof client.v1.shipping.trackers>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipping/trackers/{id}', params, keyArgs] as const
}

export function getV1ShippingTrackersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipping.trackers>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ShippingTrackersIdQueryKey>
  >({
    queryKey: getV1ShippingTrackersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.shipping
        .trackers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1ShippingTrackersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.shipping.trackers>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1ShippingTrackersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1ShippingTrackersIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV1ShippingTrackersIdMutationKey() {
  return ['v1', '/v1/shipping/trackers/{id}', 'PUT'] as const
}

export function getPutV1ShippingTrackersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.shipping.trackers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1ShippingTrackersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shipping.trackers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1ShippingTrackersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.shipping.trackers>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.shipping.trackers>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.shipping.trackers>['put']>[1]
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
    const mutationDefaults = getPutV1ShippingTrackersIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
