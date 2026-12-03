import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1AppIndexKey(options?: Parameters<typeof client.api.v1.app.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/', keyArgs] as const
}

export function useGetApiV1AppIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.app.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.app.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.app.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppIndexKey() {
  return ['api', '/api/v1/app/', 'POST'] as const
}

export function usePostApiV1AppIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.app.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.app.post>[0]
      options?: Parameters<typeof client.api.v1.app.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.app.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.app.post>[0]
        options?: Parameters<typeof client.api.v1.app.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.app.post>[0]
            options?: Parameters<typeof client.api.v1.app.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdIndexKey(params: Parameters<typeof client.api.v1.app>[0]) {
  return ['api', '/api/v1/app/{app_id}/', params] as const
}

export function useGetApiV1AppAppIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppAppIdIndexKey() {
  return ['api', '/api/v1/app/{app_id}/', 'PUT'] as const
}

export function usePutApiV1AppAppIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppAppIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdIndexKey() {
  return ['api', '/api/v1/app/{app_id}/', 'DELETE'] as const
}

export function useDeleteApiV1AppAppIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdAttemptEndpointEndpointIdIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/attempt/endpoint/{endpoint_id}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AppAppIdAttemptEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptEndpointEndpointIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.endpoint(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdAttemptEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptEndpointEndpointIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['endpoint']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.endpoint(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdAttemptMsgMsgIdIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/attempt/msg/{msg_id}/', params, params2, keyArgs] as const
}

export function useGetApiV1AppAppIdAttemptMsgMsgIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptMsgMsgIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.msg(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdAttemptMsgMsgIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['attempt']['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdAttemptMsgMsgIdIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['attempt']['msg']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .attempt.msg(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/endpoint/', params, keyArgs] as const
}

export function useGetApiV1AppAppIdEndpointIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpointIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).endpoint.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/', params, params2] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).endpoint(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppAppIdEndpointEndpointIdIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/', 'PUT'] as const
}

export function usePutApiV1AppAppIdEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppAppIdEndpointEndpointIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdEndpointEndpointIdIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/', 'DELETE'] as const
}

export function useDeleteApiV1AppAppIdEndpointEndpointIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdEndpointEndpointIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdHeadersIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/', params, params2] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdHeadersIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdHeadersIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppAppIdEndpointEndpointIdHeadersIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/', 'PUT'] as const
}

export function usePutApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppAppIdEndpointEndpointIdHeadersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1AppAppIdEndpointEndpointIdHeadersIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/headers/', 'PATCH'] as const
}

export function usePatchApiV1AppAppIdEndpointEndpointIdHeadersIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AppAppIdEndpointEndpointIdHeadersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['headers']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .headers.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdMsgIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/msg/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdMsgIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdMsgIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdMsgIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdMsgIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['msg']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointEndpointIdRecoverIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/recover/', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpointEndpointIdRecoverIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointEndpointIdRecoverIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['recover']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .recover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointEndpointIdReplayMissingIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/replay-missing/', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpointEndpointIdReplayMissingIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointEndpointIdReplayMissingIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['replay-missing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          ['replay-missing'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdSecretIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/', params, params2] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdSecretIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdSecretIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdSecretIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdSecretIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .secret.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdEndpointEndpointIdSecretRotateIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/secret/rotate/', 'POST'] as const
}

export function usePostApiV1AppAppIdEndpointEndpointIdSecretRotateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdEndpointEndpointIdSecretRotateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['secret']['rotate']['post']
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
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['secret']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['secret']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .secret.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdStatsIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/stats/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdStatsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdStatsIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdStatsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdStatsIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['stats']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .stats.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdEndpointEndpointIdTransformationIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
) {
  return [
    'api',
    '/api/v1/app/{app_id}/endpoint/{endpoint_id}/transformation/',
    params,
    params2,
  ] as const
}

export function useGetApiV1AppAppIdEndpointEndpointIdTransformationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdTransformationIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .transformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdEndpointEndpointIdTransformationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdEndpointEndpointIdTransformationIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .transformation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchApiV1AppAppIdEndpointEndpointIdTransformationIndexKey() {
  return ['api', '/api/v1/app/{app_id}/endpoint/{endpoint_id}/transformation/', 'PATCH'] as const
}

export function usePatchApiV1AppAppIdEndpointEndpointIdTransformationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1AppAppIdEndpointEndpointIdTransformationIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['endpoint']>['transformation']['patch']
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
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['transformation']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['endpoint']
              >['transformation']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .endpoint(params2)
          .transformation.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdIntegrationIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/integration/', params, keyArgs] as const
}

export function useGetApiV1AppAppIdIntegrationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIntegrationIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).integration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdIntegrationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIntegrationIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).integration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdIntegrationIndexKey() {
  return ['api', '/api/v1/app/{app_id}/integration/', 'POST'] as const
}

export function usePostApiV1AppAppIdIntegrationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdIntegrationIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['integration']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['integration']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdIntegrationIntegIdIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/', params, params2] as const
}

export function useGetApiV1AppAppIdIntegrationIntegIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIntegrationIntegIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdIntegrationIntegIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIntegrationIntegIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AppAppIdIntegrationIntegIdIndexKey() {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/', 'PUT'] as const
}

export function usePutApiV1AppAppIdIntegrationIntegIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AppAppIdIntegrationIntegIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdIntegrationIntegIdIndexKey() {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/', 'DELETE'] as const
}

export function useDeleteApiV1AppAppIdIntegrationIntegIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdIntegrationIntegIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdIntegrationIntegIdKeyIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/key/', params, params2] as const
}

export function useGetApiV1AppAppIdIntegrationIntegIdKeyIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIntegrationIntegIdKeyIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration(params2)
          .key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdIntegrationIntegIdKeyIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdIntegrationIntegIdKeyIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration(params2)
          .key.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdIntegrationIntegIdKeyRotateIndexKey() {
  return ['api', '/api/v1/app/{app_id}/integration/{integ_id}/key/rotate/', 'POST'] as const
}

export function usePostApiV1AppAppIdIntegrationIntegIdKeyRotateIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['integration']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdIntegrationIntegIdKeyRotateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['integration']>['key']['rotate']['post']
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
                ReturnType<typeof client.api.v1.app>['integration']
              >['key']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.api.v1.app>['integration']
              >['key']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .integration(params2)
          .key.rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/', params, keyArgs] as const
}

export function useGetApiV1AppAppIdMsgIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdMsgIndexKey() {
  return ['api', '/api/v1/app/{app_id}/msg/', 'POST'] as const
}

export function usePostApiV1AppAppIdMsgIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdMsgIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.app>['msg']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.app>['msg']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.app(params).msg.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
) {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/', params, params2] as const
}

export function useGetApiV1AppAppIdMsgMsgIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.app(params).msg(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdAttemptIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/attempt/', params, params2, keyArgs] as const
}

export function useGetApiV1AppAppIdMsgMsgIdAttemptIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdAttemptIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgIdAttemptIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdAttemptIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
) {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/',
    params,
    params2,
    params3,
  ] as const
}

export function useGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdAttemptAttemptIdIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexKey() {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/attempt/{attempt_id}/content/',
    'DELETE',
  ] as const
}

export function useDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
        >['content']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
            >['content']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdMsgMsgIdAttemptAttemptIdContentIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
            >['content']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
          >['content']['delete']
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
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
              >['content']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['attempt']
              >['content']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .attempt(params3)
          .content.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AppAppIdMsgMsgIdContentIndexKey() {
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/content/', 'DELETE'] as const
}

export function useDeleteApiV1AppAppIdMsgMsgIdContentIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AppAppIdMsgMsgIdContentIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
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
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['content']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .content.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdEndpointIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/', params, params2, keyArgs] as const
}

export function useGetApiV1AppAppIdMsgMsgIdEndpointIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdEndpointIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgIdEndpointIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdEndpointIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexKey(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
    >['attempt']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/attempt/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['attempt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
      >['attempt']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['attempt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint(params3)
          .attempt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['attempt']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['attempt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
      >['attempt']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AppAppIdMsgMsgIdEndpointEndpointIdAttemptIndexKey(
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
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['attempt']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint(params3)
          .attempt.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexKey() {
  return [
    'api',
    '/api/v1/app/{app_id}/msg/{msg_id}/endpoint/{endpoint_id}/resend/',
    'POST',
  ] as const
}

export function usePostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
        >['resend']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.app>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.app>['msg']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AppAppIdMsgMsgIdEndpointEndpointIdResendIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
            >['resend']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
          >['resend']['post']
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
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['resend']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.app>['msg']>['endpoint']
              >['resend']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .app(params)
          .msg(params2)
          .endpoint(params3)
          .resend.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AuthAppPortalAccessAppIdIndexKey() {
  return ['api', '/api/v1/auth/app-portal-access/{app_id}/', 'POST'] as const
}

export function usePostApiV1AuthAppPortalAccessAppIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.auth)['app-portal-access']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AuthAppPortalAccessAppIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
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
              ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.auth)['app-portal-access']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.auth['app-portal-access'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AuthAppAppIdExpireAllIndexKey() {
  return ['api', '/api/v1/auth/app/{app_id}/expire-all/', 'POST'] as const
}

export function usePostApiV1AuthAppAppIdExpireAllIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.auth.app>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AuthAppAppIdExpireAllIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.auth.app>['expire-all']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.auth
          .app(params)
          ['expire-all'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AuthDashboardAccessAppIdIndexKey() {
  return ['api', '/api/v1/auth/dashboard-access/{app_id}/', 'POST'] as const
}

export function usePostApiV1AuthDashboardAccessAppIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.auth)['dashboard-access']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AuthDashboardAccessAppIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']>[1]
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
              ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.auth)['dashboard-access']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.auth['dashboard-access'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1AuthLogoutIndexKey() {
  return ['api', '/api/v1/auth/logout/', 'POST'] as const
}

export function usePostApiV1AuthLogoutIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
      options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AuthLogoutIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.auth.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
        options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.auth.logout.post>[0]
            options?: Parameters<typeof client.api.v1.auth.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.auth.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BackgroundTaskIndexKey(
  options?: Parameters<(typeof client.api.v1)['background-task']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/background-task/', keyArgs] as const
}

export function useGetApiV1BackgroundTaskIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['background-task']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BackgroundTaskIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['background-task'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BackgroundTaskIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['background-task']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BackgroundTaskIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['background-task']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['background-task'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BackgroundTaskTaskIdIndexKey(
  params: Parameters<(typeof client.api.v1)['background-task']>[0],
) {
  return ['api', '/api/v1/background-task/{task_id}/', params] as const
}

export function useGetApiV1BackgroundTaskTaskIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['background-task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['background-task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BackgroundTaskTaskIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['background-task'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BackgroundTaskTaskIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['background-task']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['background-task']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BackgroundTaskTaskIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['background-task']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['background-task'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1EventTypeIndexKey(
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/event-type/', keyArgs] as const
}

export function useGetApiV1EventTypeIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EventTypeIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1)['event-type']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['event-type']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EventTypeIndexKey() {
  return ['api', '/api/v1/event-type/', 'POST'] as const
}

export function usePostApiV1EventTypeIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
      options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EventTypeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['event-type']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
        options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1)['event-type']['post']>[0]
            options?: Parameters<(typeof client.api.v1)['event-type']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['event-type'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EventTypeEventTypeNameIndexKey(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
) {
  return ['api', '/api/v1/event-type/{event_type_name}/', params] as const
}

export function useGetApiV1EventTypeEventTypeNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeEventTypeNameIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EventTypeEventTypeNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EventTypeEventTypeNameIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1['event-type'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1EventTypeEventTypeNameIndexKey() {
  return ['api', '/api/v1/event-type/{event_type_name}/', 'PUT'] as const
}

export function usePutApiV1EventTypeEventTypeNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1EventTypeEventTypeNameIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['event-type'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1EventTypeEventTypeNameIndexKey() {
  return ['api', '/api/v1/event-type/{event_type_name}/', 'DELETE'] as const
}

export function useDeleteApiV1EventTypeEventTypeNameIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1)['event-type']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1EventTypeEventTypeNameIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.api.v1)['event-type']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.api.v1)['event-type']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['event-type'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1HealthIndexKey() {
  return ['api', '/api/v1/health/'] as const
}

export function useGetApiV1HealthIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1HealthIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
