import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getRoutingKey() {
  return ['routing'] as const
}

export function getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryKey(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateReachableRange']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'routing',
    '/routing/{versionNumber}/calculateReachableRange/{origin}/{contentType}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateReachableRange']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryKey>
  >({
    queryKey: getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .routing(params)
        .calculateReachableRange(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRoutingVersionNumberCalculateReachableRangeOriginContentType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.routing>[0],
  params2: () => Parameters<ReturnType<typeof client.routing>['calculateReachableRange']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRoutingVersionNumberCalculateReachableRangeOriginContentTypeMutationKey() {
  return [
    'routing',
    '/routing/{versionNumber}/calculateReachableRange/{origin}/{contentType}',
    'POST',
  ] as const
}

export function getPostRoutingVersionNumberCalculateReachableRangeOriginContentTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateReachableRange']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingVersionNumberCalculateReachableRangeOriginContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .routing(params)
        .calculateReachableRange(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRoutingVersionNumberCalculateReachableRangeOriginContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.routing>[0],
  params2: () => Parameters<ReturnType<typeof client.routing>['calculateReachableRange']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostRoutingVersionNumberCalculateReachableRangeOriginContentTypeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryKey(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateRoute']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'routing',
    '/routing/{versionNumber}/calculateRoute/{locations}/{contentType}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateRoute']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryKey>
  >({
    queryKey: getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .routing(params)
        .calculateRoute(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectRoutingVersionNumberCalculateRouteLocationsContentType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.routing>[0],
  params2: () => Parameters<ReturnType<typeof client.routing>['calculateRoute']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  })
}

export function getPostRoutingVersionNumberCalculateRouteLocationsContentTypeMutationKey() {
  return [
    'routing',
    '/routing/{versionNumber}/calculateRoute/{locations}/{contentType}',
    'POST',
  ] as const
}

export function getPostRoutingVersionNumberCalculateRouteLocationsContentTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateRoute']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRoutingVersionNumberCalculateRouteLocationsContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .routing(params)
        .calculateRoute(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostRoutingVersionNumberCalculateRouteLocationsContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.routing>[0],
  params2: () => Parameters<ReturnType<typeof client.routing>['calculateRoute']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostRoutingVersionNumberCalculateRouteLocationsContentTypeMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
