import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1KeysApiCurrentSerialKey(
  params: Parameters<typeof client.v1.KeysApi.Current>[0],
) {
  return ['v1', '/v1/KeysApi/Current/{serial}', params] as const
}

export function useGetV1KeysApiCurrentSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Current>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Current>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiCurrentSerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Current(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KeysApiCurrentSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Current>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Current>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiCurrentSerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Current>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Current(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1KeysApiCustomSerialKey(
  params: Parameters<typeof client.v1.KeysApi.Custom>[0],
) {
  return ['v1', '/v1/KeysApi/Custom/{serial}', params] as const
}

export function useGetV1KeysApiCustomSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Custom>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Custom>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiCustomSerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Custom(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KeysApiCustomSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Custom>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Custom>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiCustomSerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Custom>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Custom(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1KeysApiExpirySerialKey(
  params: Parameters<typeof client.v1.KeysApi.Expiry>[0],
) {
  return ['v1', '/v1/KeysApi/Expiry/{serial}', params] as const
}

export function useGetV1KeysApiExpirySerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Expiry>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiExpirySerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Expiry(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KeysApiExpirySerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Expiry>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiExpirySerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Expiry>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Expiry(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1KeysApiFindSerialKey(params: Parameters<typeof client.v1.KeysApi.Find>[0]) {
  return ['v1', '/v1/KeysApi/Find/{serial}', params] as const
}

export function useGetV1KeysApiFindSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Find>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Find>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiFindSerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Find(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KeysApiFindSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.KeysApi.Find>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.KeysApi.Find>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KeysApiFindSerialKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.KeysApi.Find>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.KeysApi.Find(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProductsApiKey() {
  return ['v1', '/v1/ProductsApi', 'POST'] as const
}

export function usePostV1ProductsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ProductsApi.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ProductsApi.post>[0]
        options?: Parameters<typeof client.v1.ProductsApi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ProductsApi.post>[0]
            options?: Parameters<typeof client.v1.ProductsApi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ProductsApiKey() {
  return ['v1', '/v1/ProductsApi', 'PATCH'] as const
}

export function usePatchV1ProductsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ProductsApi.patch>[0]
      options?: Parameters<typeof client.v1.ProductsApi.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ProductsApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.patch>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ProductsApi.patch>[0]
        options?: Parameters<typeof client.v1.ProductsApi.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ProductsApi.patch>[0]
            options?: Parameters<typeof client.v1.ProductsApi.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProductsApiCountKey() {
  return ['v1', '/v1/ProductsApi/Count', 'POST'] as const
}

export function usePostV1ProductsApiCount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Count.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Count.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ProductsApi.Count.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.Count.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsApiCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.ProductsApi.Count.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ProductsApi.Count.post>[0]
        options?: Parameters<typeof client.v1.ProductsApi.Count.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ProductsApi.Count.post>[0]
            options?: Parameters<typeof client.v1.ProductsApi.Count.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi.Count.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProductsApiFindKey() {
  return ['v1', '/v1/ProductsApi/Find', 'POST'] as const
}

export function usePostV1ProductsApiFind<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Find.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Find.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ProductsApi.Find.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.Find.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsApiFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Find.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ProductsApi.Find.post>[0]
        options?: Parameters<typeof client.v1.ProductsApi.Find.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ProductsApi.Find.post>[0]
            options?: Parameters<typeof client.v1.ProductsApi.Find.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi.Find.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProductsApiListKey() {
  return ['v1', '/v1/ProductsApi/List', 'POST'] as const
}

export function usePostV1ProductsApiList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.List.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.List.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ProductsApi.List.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.List.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsApiListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.List.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ProductsApi.List.post>[0]
        options?: Parameters<typeof client.v1.ProductsApi.List.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ProductsApi.List.post>[0]
            options?: Parameters<typeof client.v1.ProductsApi.List.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi.List.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProductsApiSaveKey() {
  return ['v1', '/v1/ProductsApi/Save', 'POST'] as const
}

export function usePostV1ProductsApiSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ProductsApi.Save.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Save.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.ProductsApi.Save.post>[0]
      options?: Parameters<typeof client.v1.ProductsApi.Save.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsApiSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.ProductsApi.Save.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.ProductsApi.Save.post>[0]
        options?: Parameters<typeof client.v1.ProductsApi.Save.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.ProductsApi.Save.post>[0]
            options?: Parameters<typeof client.v1.ProductsApi.Save.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi.Save.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProductsApiSerialKey() {
  return ['v1', '/v1/ProductsApi/{serial}', 'POST'] as const
}

export function usePostV1ProductsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ProductsApi>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProductsApiSerialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.ProductsApi>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProductsApiSerialKey() {
  return ['v1', '/v1/ProductsApi/{serial}', 'DELETE'] as const
}

export function useDeleteV1ProductsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ProductsApi>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProductsApiSerialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.ProductsApi>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.ProductsApi>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.ProductsApi(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1SubscriptionsApiKey() {
  return ['v1', '/v1/SubscriptionsApi', 'PUT'] as const
}

export function usePutV1SubscriptionsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.put>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SubscriptionsApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.put>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.put>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubscriptionsApiKey() {
  return ['v1', '/v1/SubscriptionsApi', 'POST'] as const
}

export function usePostV1SubscriptionsApi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.post>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.post>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubscriptionsApiCountKey() {
  return ['v1', '/v1/SubscriptionsApi/Count', 'POST'] as const
}

export function usePostV1SubscriptionsApiCount<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Count.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Count.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Count.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.Count.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.Count.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubscriptionsApiDisableKey() {
  return ['v1', '/v1/SubscriptionsApi/Disable', 'POST'] as const
}

export function usePostV1SubscriptionsApiDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.Disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1SubscriptionsApiDisableKey() {
  return ['v1', '/v1/SubscriptionsApi/Disable', 'PATCH'] as const
}

export function usePatchV1SubscriptionsApiDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1SubscriptionsApiDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Disable.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.Disable.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.Disable.patch(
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

export function getPostV1SubscriptionsApiEnableKey() {
  return ['v1', '/v1/SubscriptionsApi/Enable', 'POST'] as const
}

export function usePostV1SubscriptionsApiEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.Enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1SubscriptionsApiEnableKey() {
  return ['v1', '/v1/SubscriptionsApi/Enable', 'PATCH'] as const
}

export function usePatchV1SubscriptionsApiEnable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1SubscriptionsApiEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Enable.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.Enable.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.Enable.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubscriptionsApiFindKey() {
  return ['v1', '/v1/SubscriptionsApi/Find', 'POST'] as const
}

export function usePostV1SubscriptionsApiFind<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Find.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Find.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Find.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.Find.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.Find.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubscriptionsApiListKey() {
  return ['v1', '/v1/SubscriptionsApi/List', 'POST'] as const
}

export function usePostV1SubscriptionsApiList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.List.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.List.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.List.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.List.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.List.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.List.post>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.List.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.List.post>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.List.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.List.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubscriptionsApiSaveKey() {
  return ['v1', '/v1/SubscriptionsApi/Save', 'POST'] as const
}

export function usePostV1SubscriptionsApiSave<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Save.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Save.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[0]
      options?: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.SubscriptionsApi.Save.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[0]
        options?: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[0]
            options?: Parameters<typeof client.v1.SubscriptionsApi.Save.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi.Save.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SubscriptionsApiSerialKey() {
  return ['v1', '/v1/SubscriptionsApi/{serial}', 'POST'] as const
}

export function usePostV1SubscriptionsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.SubscriptionsApi>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SubscriptionsApiSerialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[0]
        options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[0]
            options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.SubscriptionsApi(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SubscriptionsApiSerialKey() {
  return ['v1', '/v1/SubscriptionsApi/{serial}', 'DELETE'] as const
}

export function useDeleteV1SubscriptionsApiSerial<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.SubscriptionsApi>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SubscriptionsApiSerialKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[0]
        options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[0]
            options: Parameters<ReturnType<typeof client.v1.SubscriptionsApi>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .SubscriptionsApi(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
