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

export function useRoutingVersionNumberCalculateReachableRangeOriginContentType<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoutingVersionNumberCalculateReachableRangeOriginContentType<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoutingVersionNumberCalculateReachableRangeOriginContentTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostRoutingVersionNumberCalculateReachableRangeOriginContentType<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostRoutingVersionNumberCalculateReachableRangeOriginContentTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useRoutingVersionNumberCalculateRouteLocationsContentType<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseRoutingVersionNumberCalculateRouteLocationsContentType<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getRoutingVersionNumberCalculateRouteLocationsContentTypeQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostRoutingVersionNumberCalculateRouteLocationsContentType<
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
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostRoutingVersionNumberCalculateRouteLocationsContentTypeMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
