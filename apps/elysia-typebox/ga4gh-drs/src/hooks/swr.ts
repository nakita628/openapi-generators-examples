import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getObjectsKey() {
  return ['objects'] as const
}

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getGetServiceInfoKey() {
  return ['service-info', '/service-info'] as const
}

export function useGetServiceInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['service-info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServiceInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client)['service-info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetServiceInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['service-info']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['service-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetServiceInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client)['service-info']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['service-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetObjectsObjectIdKey(params: Parameters<typeof client.objects>[0]) {
  return ['objects', '/objects/{object_id}', params] as const
}

export function useGetObjectsObjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.objects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObjectsObjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.objects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostObjectsObjectIdKey() {
  return ['objects', '/objects/{object_id}', 'POST'] as const
}

export function usePostObjectsObjectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.objects>['post']>[0]
        options?: Parameters<ReturnType<typeof client.objects>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.objects>['post']>[0]
        options?: Parameters<ReturnType<typeof client.objects>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.objects>['post']>[0]
            options?: Parameters<ReturnType<typeof client.objects>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.objects(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsObjectsObjectIdKey() {
  return ['objects', '/objects/{object_id}', 'OPTIONS'] as const
}

export function useOptionsObjectsObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.objects>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsObjectsObjectIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.objects>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.objects>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.objects>['options']>[0] } },
      ) => {
        const { data, error } = await client.objects(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostObjectsKey() {
  return ['objects', '/objects', 'POST'] as const
}

export function usePostObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.objects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.objects.post>[0]
      options?: Parameters<typeof client.objects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.objects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.objects.post>[0]
        options?: Parameters<typeof client.objects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.objects.post>[0]
            options?: Parameters<typeof client.objects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.objects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsObjectsKey() {
  return ['objects', '/objects', 'OPTIONS'] as const
}

export function useOptionsObjects<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.objects.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.objects.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsObjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.objects.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.objects.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.objects.options>[0] } },
      ) => {
        const { data, error } = await client.objects.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetObjectsObjectIdAccessAccessIdKey(
  params: Parameters<typeof client.objects>[0],
  params2: Parameters<ReturnType<typeof client.objects>['access']>[0],
) {
  return ['objects', '/objects/{object_id}/access/{access_id}', params, params2] as const
}

export function useGetObjectsObjectIdAccessAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  params2: Parameters<ReturnType<typeof client.objects>['access']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectIdAccessAccessIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects(params).access(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetObjectsObjectIdAccessAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  params2: Parameters<ReturnType<typeof client.objects>['access']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetObjectsObjectIdAccessAccessIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.objects(params).access(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostObjectsObjectIdAccessAccessIdKey() {
  return ['objects', '/objects/{object_id}/access/{access_id}', 'POST'] as const
}

export function usePostObjectsObjectIdAccessAccessId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.objects>[0],
  params2: Parameters<ReturnType<typeof client.objects>['access']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsObjectIdAccessAccessIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.objects>['access']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.objects>['access']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .objects(params)
          .access(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostObjectsAccessKey() {
  return ['objects', '/objects/access', 'POST'] as const
}

export function usePostObjectsAccess<
  TError = Exclude<Awaited<ReturnType<typeof client.objects.access.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.objects.access.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.objects.access.post>[0]
      options?: Parameters<typeof client.objects.access.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostObjectsAccessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.objects.access.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.objects.access.post>[0]
        options?: Parameters<typeof client.objects.access.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.objects.access.post>[0]
            options?: Parameters<typeof client.objects.access.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.objects.access.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
