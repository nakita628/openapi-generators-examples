import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1ClipsKey(options?: Parameters<typeof client.api.v1.clips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clips', keyArgs] as const
}

export function useGetApiV1Clips<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.clips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Clips<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.clips.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClipsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.clips.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clips.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ClipsKey() {
  return ['api', '/api/v1/clips', 'POST'] as const
}

export function usePostApiV1Clips<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clips.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clips.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.clips.post>[0]
      options?: Parameters<typeof client.api.v1.clips.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClipsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.clips.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.clips.post>[0]
        options?: Parameters<typeof client.api.v1.clips.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.clips.post>[0]
            options?: Parameters<typeof client.api.v1.clips.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.clips.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ClipsIdKey(params: Parameters<typeof client.api.v1.clips>[0]) {
  return ['api', '/api/v1/clips/{id}', params] as const
}

export function useGetApiV1ClipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.clips>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ClipsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clips(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.clips>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ClipsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clips(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ClipsIdKey() {
  return ['api', '/api/v1/clips/{id}', 'PUT'] as const
}

export function usePutApiV1ClipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ClipsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.clips>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.clips(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ClipsIdKey() {
  return ['api', '/api/v1/clips/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ClipsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clips>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ClipsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clips>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.clips>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.clips(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DirectUploadsKey() {
  return ['api', '/api/v1/direct_uploads'] as const
}

export function useGetApiV1DirectUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.direct_uploads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1DirectUploadsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.direct_uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DirectUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.direct_uploads.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1DirectUploadsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.direct_uploads.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.direct_uploads.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MediasKey(options?: Parameters<typeof client.api.v1.medias.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/medias', keyArgs] as const
}

export function useGetApiV1Medias<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.medias.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.medias.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Medias<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.medias.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediasKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.medias.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.medias.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1MediasKey() {
  return ['api', '/api/v1/medias', 'POST'] as const
}

export function usePostApiV1Medias<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.medias.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.medias.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.medias.post>[0]
      options?: Parameters<typeof client.api.v1.medias.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1MediasKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.medias.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.medias.post>[0]
        options?: Parameters<typeof client.api.v1.medias.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.medias.post>[0]
            options?: Parameters<typeof client.api.v1.medias.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.medias.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MediasIdKey(params: Parameters<typeof client.api.v1.medias>[0]) {
  return ['api', '/api/v1/medias/{id}', params] as const
}

export function useGetApiV1MediasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.medias>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediasIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.medias(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MediasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.medias>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MediasIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.medias(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1MediasIdKey() {
  return ['api', '/api/v1/medias/{id}', 'PUT'] as const
}

export function usePutApiV1MediasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1MediasIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.medias>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.medias(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1MediasIdKey() {
  return ['api', '/api/v1/medias/{id}', 'DELETE'] as const
}

export function useDeleteApiV1MediasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.medias>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1MediasIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.medias>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.medias>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.medias(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WebhookSubscriptionsKey(
  options?: Parameters<typeof client.api.v1.webhook_subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhook_subscriptions', keyArgs] as const
}

export function useGetApiV1WebhookSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.webhook_subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhookSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhook_subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WebhookSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.webhook_subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhookSubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhook_subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WebhookSubscriptionsKey() {
  return ['api', '/api/v1/webhook_subscriptions', 'POST'] as const
}

export function usePostApiV1WebhookSubscriptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.webhook_subscriptions.post>[0]
      options?: Parameters<typeof client.api.v1.webhook_subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WebhookSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.webhook_subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.webhook_subscriptions.post>[0]
        options?: Parameters<typeof client.api.v1.webhook_subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.webhook_subscriptions.post>[0]
            options?: Parameters<typeof client.api.v1.webhook_subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.webhook_subscriptions.post(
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

export function getGetApiV1WebhookSubscriptionsIdKey(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
) {
  return ['api', '/api/v1/webhook_subscriptions/{id}', params] as const
}

export function useGetApiV1WebhookSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhookSubscriptionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhook_subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WebhookSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhookSubscriptionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhook_subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1WebhookSubscriptionsIdKey() {
  return ['api', '/api/v1/webhook_subscriptions/{id}', 'DELETE'] as const
}

export function useDeleteApiV1WebhookSubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhook_subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1WebhookSubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.webhook_subscriptions>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .webhook_subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
