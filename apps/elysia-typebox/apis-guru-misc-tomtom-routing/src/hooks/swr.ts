import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getRoutingKey() {
  return ['routing'] as const
}

export function getGetRoutingVersionNumberCalculateReachableRangeOriginContentTypeKey(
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

export function useGetRoutingVersionNumberCalculateReachableRangeOriginContentType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingVersionNumberCalculateReachableRangeOriginContentTypeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .routing(params)
          .calculateReachableRange(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoutingVersionNumberCalculateReachableRangeOriginContentType<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingVersionNumberCalculateReachableRangeOriginContentTypeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .routing(params)
          .calculateReachableRange(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRoutingVersionNumberCalculateReachableRangeOriginContentTypeKey() {
  return [
    'routing',
    '/routing/{versionNumber}/calculateReachableRange/{origin}/{contentType}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateReachableRange']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateReachableRange']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostRoutingVersionNumberCalculateReachableRangeOriginContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client
          .routing(params)
          .calculateReachableRange(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetRoutingVersionNumberCalculateRouteLocationsContentTypeKey(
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

export function useGetRoutingVersionNumberCalculateRouteLocationsContentType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingVersionNumberCalculateRouteLocationsContentTypeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .routing(params)
          .calculateRoute(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetRoutingVersionNumberCalculateRouteLocationsContentType<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetRoutingVersionNumberCalculateRouteLocationsContentTypeKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .routing(params)
          .calculateRoute(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostRoutingVersionNumberCalculateRouteLocationsContentTypeKey() {
  return [
    'routing',
    '/routing/{versionNumber}/calculateRoute/{locations}/{contentType}',
    'POST',
  ] as const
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
>(
  params: Parameters<typeof client.routing>[0],
  params2: Parameters<ReturnType<typeof client.routing>['calculateRoute']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRoutingVersionNumberCalculateRouteLocationsContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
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
            body: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.routing>['calculateRoute']>>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .routing(params)
          .calculateRoute(params2)(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
