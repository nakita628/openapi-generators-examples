import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getTagsKey() {
  return ['tags'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1DiscoverersKey(options?: Parameters<typeof client.v1.discoverers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/discoverers', keyArgs] as const
}

export function useGetV1Discoverers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.discoverers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DiscoverersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.discoverers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Discoverers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.discoverers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DiscoverersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.discoverers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DiscoverersKey() {
  return ['v1', '/v1/discoverers', 'POST'] as const
}

export function usePostV1Discoverers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.discoverers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.discoverers.post>[0]
      options?: Parameters<typeof client.v1.discoverers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DiscoverersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.discoverers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.discoverers.post>[0]
        options?: Parameters<typeof client.v1.discoverers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.discoverers.post>[0]
            options?: Parameters<typeof client.v1.discoverers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.discoverers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameKey(
  params: Parameters<typeof client.v1.registries.name>[0],
) {
  return ['v1', '/v1/registries/name/{registryName}', params] as const
}

export function useGetV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries.name(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries.name(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1RegistriesNameRegistryNameKey() {
  return ['v1', '/v1/registries/name/{registryName}', 'PUT'] as const
}

export function usePutV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1RegistriesNameRegistryNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries.name(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistriesNameRegistryNameKey() {
  return ['v1', '/v1/registries/name/{registryName}', 'POST'] as const
}

export function usePostV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistriesNameRegistryNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries.name(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1RegistriesNameRegistryNameKey() {
  return ['v1', '/v1/registries/name/{registryName}', 'DELETE'] as const
}

export function useDeleteV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RegistriesNameRegistryNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries
          .name(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1RegistriesNameRegistryNameSchemasNameSchemaNameKey() {
  return ['v1', '/v1/registries/name/{registryName}/schemas/name/{schemaName}', 'PUT'] as const
}

export function usePutV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1RegistriesNameRegistryNameSchemasNameSchemaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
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
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameKey() {
  return ['v1', '/v1/registries/name/{registryName}/schemas/name/{schemaName}', 'POST'] as const
}

export function usePostV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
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
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameKey() {
  return ['v1', '/v1/registries/name/{registryName}/schemas/name/{schemaName}', 'DELETE'] as const
}

export function useDeleteV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DiscoverersIdDiscovererIdKey(
  params: Parameters<typeof client.v1.discoverers.id>[0],
) {
  return ['v1', '/v1/discoverers/id/{discovererId}', params] as const
}

export function useGetV1DiscoverersIdDiscovererId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DiscoverersIdDiscovererIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.discoverers.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DiscoverersIdDiscovererId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DiscoverersIdDiscovererIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.discoverers.id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1DiscoverersIdDiscovererIdKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}', 'PUT'] as const
}

export function usePutV1DiscoverersIdDiscovererId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DiscoverersIdDiscovererIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.discoverers.id(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DiscoverersIdDiscovererIdKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}', 'DELETE'] as const
}

export function useDeleteV1DiscoverersIdDiscovererId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DiscoverersIdDiscovererIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.discoverers.id(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PolicyKey(options?: Parameters<typeof client.v1.policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/policy', keyArgs] as const
}

export function useGetV1Policy<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Policy<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.policy.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PolicyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.policy.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PolicyKey() {
  return ['v1', '/v1/policy', 'PUT'] as const
}

export function usePutV1Policy<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.policy.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.policy.put>[0]
      options?: Parameters<typeof client.v1.policy.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.policy.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.policy.put>[0]
        options?: Parameters<typeof client.v1.policy.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.policy.put>[0]
            options?: Parameters<typeof client.v1.policy.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.policy.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PolicyKey() {
  return ['v1', '/v1/policy', 'DELETE'] as const
}

export function useDeleteV1Policy<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.policy.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.policy.delete>[0]
      options?: Parameters<typeof client.v1.policy.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.policy.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.policy.delete>[0]
        options?: Parameters<typeof client.v1.policy.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.policy.delete>[0]
            options?: Parameters<typeof client.v1.policy.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.policy.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionKey() {
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/version/{schemaVersion}',
    'DELETE',
  ] as const
}

export function useDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
          >['delete']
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
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['version']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['version']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .version(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageKey(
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
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .language(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageKey(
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
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .language(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageKey() {
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
    'POST',
  ] as const
}

export function usePostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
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
            body?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['language']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['language']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .language(params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.registries.name>['schemas']['name']
    >['export#type']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/export#type',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['export#type']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.registries.name>['schemas']['name']
      >['export#type']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['export#type']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          ['export#type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['export#type']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.registries.name>['schemas']['name']
      >['export#type']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['export#type']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          ['export#type'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
    >['source']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}/source',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['source']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['source']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceKey(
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
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['source']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .language(params3)
          .source.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['source']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['source']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceKey(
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
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['source']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .language(params3)
          .source.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DiscoverKey() {
  return ['v1', '/v1/discover', 'POST'] as const
}

export function usePostV1Discover<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discover.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.discover.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.discover.post>[0]
      options?: Parameters<typeof client.v1.discover.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DiscoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.discover.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.discover.post>[0]
        options?: Parameters<typeof client.v1.discover.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.discover.post>[0]
            options?: Parameters<typeof client.v1.discover.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.discover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RegistriesKey(options?: Parameters<typeof client.v1.registries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/registries', keyArgs] as const
}

export function useGetV1Registries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.registries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Registries<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registries.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.registries.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsKey(
            params,
            params2,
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
              ReturnType<typeof client.v1.registries.name>['schemas']['name']
            >['versions']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas.name(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameSchemasKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/registries/name/{registryName}/schemas', params, keyArgs] as const
}

export function useGetV1RegistriesNameRegistryNameSchemas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries.name(params).schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryNameSchemas<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries.name(params).schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
}

export function useGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTagsResourceArnKey() {
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RegistriesNameRegistryNameSchemasSearchKeywordsKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  options: Parameters<
    ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/search#keywords',
    params,
    keyArgs,
  ] as const
}

export function useGetV1RegistriesNameRegistryNameSchemasSearchKeywords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasSearchKeywordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas['search#keywords'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RegistriesNameRegistryNameSchemasSearchKeywords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RegistriesNameRegistryNameSchemasSearchKeywordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.registries
          .name(params)
          .schemas['search#keywords'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DiscoverersIdDiscovererIdStartKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}/start', 'POST'] as const
}

export function usePostV1DiscoverersIdDiscovererIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['start']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DiscoverersIdDiscovererIdStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['start']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.discoverers
          .id(params)
          .start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DiscoverersIdDiscovererIdStopKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}/stop', 'POST'] as const
}

export function usePostV1DiscoverersIdDiscovererIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DiscoverersIdDiscovererIdStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.discoverers
          .id(params)
          .stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
