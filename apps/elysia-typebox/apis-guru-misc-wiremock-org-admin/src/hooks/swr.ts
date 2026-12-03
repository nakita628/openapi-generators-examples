import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAdminKey() {
  return ['__admin'] as const
}

export function getGetAdminMappingsKey(
  options?: Parameters<typeof client.__admin.mappings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['__admin', '/__admin/mappings', keyArgs] as const
}

export function useGetAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.mappings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminMappingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.mappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.mappings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminMappingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.__admin.mappings.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.mappings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminMappingsKey() {
  return ['__admin', '/__admin/mappings', 'POST'] as const
}

export function usePostAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.__admin.mappings.post>[0]
      options?: Parameters<typeof client.__admin.mappings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.__admin.mappings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.__admin.mappings.post>[0]
        options?: Parameters<typeof client.__admin.mappings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.__admin.mappings.post>[0]
            options?: Parameters<typeof client.__admin.mappings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminMappingsKey() {
  return ['__admin', '/__admin/mappings', 'DELETE'] as const
}

export function useDeleteAdminMappings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.mappings.delete>[0]
      options?: Parameters<typeof client.__admin.mappings.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminMappingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.__admin.mappings.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.mappings.delete>[0]
        options?: Parameters<typeof client.__admin.mappings.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.mappings.delete>[0]
            options?: Parameters<typeof client.__admin.mappings.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminMappingsFindByMetadataKey() {
  return ['__admin', '/__admin/mappings/find-by-metadata', 'POST'] as const
}

export function usePostAdminMappingsFindByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminMappingsFindByMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.__admin.mappings)['find-by-metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[0]
        options?: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[0]
            options?: Parameters<(typeof client.__admin.mappings)['find-by-metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings['find-by-metadata'].post(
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

export function getPostAdminMappingsImportKey() {
  return ['__admin', '/__admin/mappings/import', 'POST'] as const
}

export function usePostAdminMappingsImport<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.mappings.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.mappings.import.post>[0]
      options?: Parameters<typeof client.__admin.mappings.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminMappingsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.mappings.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.mappings.import.post>[0]
        options?: Parameters<typeof client.__admin.mappings.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.mappings.import.post>[0]
            options?: Parameters<typeof client.__admin.mappings.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminMappingsRemoveByMetadataKey() {
  return ['__admin', '/__admin/mappings/remove-by-metadata', 'POST'] as const
}

export function usePostAdminMappingsRemoveByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminMappingsRemoveByMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.__admin.mappings)['remove-by-metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[0]
        options?: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[0]
            options?: Parameters<(typeof client.__admin.mappings)['remove-by-metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings['remove-by-metadata'].post(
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

export function getPostAdminMappingsResetKey() {
  return ['__admin', '/__admin/mappings/reset', 'POST'] as const
}

export function usePostAdminMappingsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.mappings.reset.post>[0]
      options?: Parameters<typeof client.__admin.mappings.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminMappingsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.mappings.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.mappings.reset.post>[0]
        options?: Parameters<typeof client.__admin.mappings.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.mappings.reset.post>[0]
            options?: Parameters<typeof client.__admin.mappings.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminMappingsSaveKey() {
  return ['__admin', '/__admin/mappings/save', 'POST'] as const
}

export function usePostAdminMappingsSave<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.mappings.save.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.mappings.save.post>[0]
      options?: Parameters<typeof client.__admin.mappings.save.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminMappingsSaveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.mappings.save.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.mappings.save.post>[0]
        options?: Parameters<typeof client.__admin.mappings.save.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.mappings.save.post>[0]
            options?: Parameters<typeof client.__admin.mappings.save.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings.save.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminMappingsStubMappingIdKey(
  params: Parameters<typeof client.__admin.mappings>[0],
) {
  return ['__admin', '/__admin/mappings/{stubMappingId}', params] as const
}

export function useGetAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.mappings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.__admin.mappings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminMappingsStubMappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.mappings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.mappings>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.__admin.mappings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminMappingsStubMappingIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.mappings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutAdminMappingsStubMappingIdKey() {
  return ['__admin', '/__admin/mappings/{stubMappingId}', 'PUT'] as const
}

export function usePutAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.mappings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutAdminMappingsStubMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[0]
        options?: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[0]
            options?: Parameters<ReturnType<typeof client.__admin.mappings>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAdminMappingsStubMappingIdKey() {
  return ['__admin', '/__admin/mappings/{stubMappingId}', 'DELETE'] as const
}

export function useDeleteAdminMappingsStubMappingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.mappings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminMappingsStubMappingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.mappings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.__admin.mappings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.mappings(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminNearMissesRequestKey() {
  return ['__admin', '/__admin/near-misses/request', 'POST'] as const
}

export function usePostAdminNearMissesRequest<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[0]
      options?: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminNearMissesRequestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.__admin)['near-misses']['request']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[0]
        options?: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[0]
            options?: Parameters<(typeof client.__admin)['near-misses']['request']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin['near-misses'].request.post(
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

export function getPostAdminNearMissesRequestPatternKey() {
  return ['__admin', '/__admin/near-misses/request-pattern', 'POST'] as const
}

export function usePostAdminNearMissesRequestPattern<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[0]
      options?: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminNearMissesRequestPatternKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.__admin)['near-misses']['request-pattern']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[0]
        options?: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.__admin)['near-misses']['request-pattern']['post']>[0]
            options?: Parameters<
              (typeof client.__admin)['near-misses']['request-pattern']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin['near-misses']['request-pattern'].post(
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

export function getPostAdminRecordingsSnapshotKey() {
  return ['__admin', '/__admin/recordings/snapshot', 'POST'] as const
}

export function usePostAdminRecordingsSnapshot<
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.__admin.recordings.snapshot.post>[0]
      options?: Parameters<typeof client.__admin.recordings.snapshot.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRecordingsSnapshotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.recordings.snapshot.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.__admin.recordings.snapshot.post>[0]
        options?: Parameters<typeof client.__admin.recordings.snapshot.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.__admin.recordings.snapshot.post>[0]
            options?: Parameters<typeof client.__admin.recordings.snapshot.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.recordings.snapshot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminRecordingsStartKey() {
  return ['__admin', '/__admin/recordings/start', 'POST'] as const
}

export function usePostAdminRecordingsStart<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.start.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.__admin.recordings.start.post>[0]
      options?: Parameters<typeof client.__admin.recordings.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRecordingsStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.recordings.start.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.__admin.recordings.start.post>[0]
        options?: Parameters<typeof client.__admin.recordings.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.__admin.recordings.start.post>[0]
            options?: Parameters<typeof client.__admin.recordings.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.recordings.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminRecordingsStatusKey() {
  return ['__admin', '/__admin/recordings/status'] as const
}

export function useGetAdminRecordingsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.recordings.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRecordingsStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.recordings.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminRecordingsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.status.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.recordings.status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRecordingsStatusKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.__admin.recordings.status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.recordings.status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminRecordingsStopKey() {
  return ['__admin', '/__admin/recordings/stop', 'POST'] as const
}

export function usePostAdminRecordingsStop<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.recordings.stop.post>[0]
      options?: Parameters<typeof client.__admin.recordings.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRecordingsStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.recordings.stop.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.recordings.stop.post>[0]
        options?: Parameters<typeof client.__admin.recordings.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.recordings.stop.post>[0]
            options?: Parameters<typeof client.__admin.recordings.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.recordings.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminRequestsKey(
  options?: Parameters<typeof client.__admin.requests.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['__admin', '/__admin/requests', keyArgs] as const
}

export function useGetAdminRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.requests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.__admin.requests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminRequestsKey() {
  return ['__admin', '/__admin/requests', 'DELETE'] as const
}

export function useDeleteAdminRequests<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.requests.delete>[0]
      options?: Parameters<typeof client.__admin.requests.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.__admin.requests.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.requests.delete>[0]
        options?: Parameters<typeof client.__admin.requests.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.requests.delete>[0]
            options?: Parameters<typeof client.__admin.requests.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.requests.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminRequestsCountKey() {
  return ['__admin', '/__admin/requests/count', 'POST'] as const
}

export function usePostAdminRequestsCount<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.count.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.count.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.__admin.requests.count.post>[0]
      options?: Parameters<typeof client.__admin.requests.count.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRequestsCountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.requests.count.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.__admin.requests.count.post>[0]
        options?: Parameters<typeof client.__admin.requests.count.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.__admin.requests.count.post>[0]
            options?: Parameters<typeof client.__admin.requests.count.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.requests.count.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminRequestsFindKey() {
  return ['__admin', '/__admin/requests/find', 'POST'] as const
}

export function usePostAdminRequestsFind<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.find.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.requests.find.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.__admin.requests.find.post>[0]
      options?: Parameters<typeof client.__admin.requests.find.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRequestsFindKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.requests.find.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.__admin.requests.find.post>[0]
        options?: Parameters<typeof client.__admin.requests.find.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.__admin.requests.find.post>[0]
            options?: Parameters<typeof client.__admin.requests.find.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.requests.find.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminRequestsRemoveKey() {
  return ['__admin', '/__admin/requests/remove', 'POST'] as const
}

export function usePostAdminRequestsRemove<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.remove.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.remove.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.__admin.requests.remove.post>[0]
      options?: Parameters<typeof client.__admin.requests.remove.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRequestsRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.requests.remove.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.__admin.requests.remove.post>[0]
        options?: Parameters<typeof client.__admin.requests.remove.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.__admin.requests.remove.post>[0]
            options?: Parameters<typeof client.__admin.requests.remove.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.requests.remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminRequestsRemoveByMetadataKey() {
  return ['__admin', '/__admin/requests/remove-by-metadata', 'POST'] as const
}

export function usePostAdminRequestsRemoveByMetadata<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[0]
      options?: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRequestsRemoveByMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.__admin.requests)['remove-by-metadata']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[0]
        options?: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[0]
            options?: Parameters<(typeof client.__admin.requests)['remove-by-metadata']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.requests['remove-by-metadata'].post(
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

export function getPostAdminRequestsResetKey() {
  return ['__admin', '/__admin/requests/reset', 'POST'] as const
}

export function usePostAdminRequestsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.requests.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.requests.reset.post>[0]
      options?: Parameters<typeof client.__admin.requests.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminRequestsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.requests.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.requests.reset.post>[0]
        options?: Parameters<typeof client.__admin.requests.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.requests.reset.post>[0]
            options?: Parameters<typeof client.__admin.requests.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.requests.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminRequestsUnmatchedKey() {
  return ['__admin', '/__admin/requests/unmatched'] as const
}

export function useGetAdminRequestsUnmatched<
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.requests.unmatched.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsUnmatchedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.requests.unmatched.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminRequestsUnmatched<
  TError = Exclude<
    Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.requests.unmatched.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsUnmatchedKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.__admin.requests.unmatched.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.requests.unmatched.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminRequestsUnmatchedNearMissesKey() {
  return ['__admin', '/__admin/requests/unmatched/near-misses'] as const
}

export function useGetAdminRequestsUnmatchedNearMisses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.__admin.requests.unmatched)['near-misses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsUnmatchedNearMissesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.__admin.requests.unmatched['near-misses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminRequestsUnmatchedNearMisses<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.__admin.requests.unmatched)['near-misses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsUnmatchedNearMissesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.__admin.requests.unmatched)['near-misses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.__admin.requests.unmatched['near-misses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetAdminRequestsRequestIdKey(
  params: Parameters<typeof client.__admin.requests>[0],
) {
  return ['__admin', '/__admin/requests/{requestId}', params] as const
}

export function useGetAdminRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.__admin.requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.__admin.requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAdminRequestsRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAdminRequestsRequestIdKey() {
  return ['__admin', '/__admin/requests/{requestId}', 'DELETE'] as const
}

export function useDeleteAdminRequestsRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.__admin.requests>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAdminRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.__admin.requests>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.__admin.requests>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.requests(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminResetKey() {
  return ['__admin', '/__admin/reset', 'POST'] as const
}

export function usePostAdminReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.reset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.reset.post>[0]
      options?: Parameters<typeof client.__admin.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.__admin.reset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.reset.post>[0]
        options?: Parameters<typeof client.__admin.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.reset.post>[0]
            options?: Parameters<typeof client.__admin.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAdminScenariosKey() {
  return ['__admin', '/__admin/scenarios'] as const
}

export function useGetAdminScenarios<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.scenarios.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.scenarios.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminScenariosKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.__admin.scenarios.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.scenarios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAdminScenarios<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.scenarios.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.__admin.scenarios.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetAdminScenariosKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.__admin.scenarios.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.__admin.scenarios.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAdminScenariosResetKey() {
  return ['__admin', '/__admin/scenarios/reset', 'POST'] as const
}

export function usePostAdminScenariosReset<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.scenarios.reset.post>[0]
      options?: Parameters<typeof client.__admin.scenarios.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminScenariosResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.__admin.scenarios.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.scenarios.reset.post>[0]
        options?: Parameters<typeof client.__admin.scenarios.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.scenarios.reset.post>[0]
            options?: Parameters<typeof client.__admin.scenarios.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.scenarios.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminSettingsKey() {
  return ['__admin', '/__admin/settings', 'POST'] as const
}

export function usePostAdminSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.settings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.settings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.__admin.settings.post>[0]
      options?: Parameters<typeof client.__admin.settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.__admin.settings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.__admin.settings.post>[0]
        options?: Parameters<typeof client.__admin.settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.__admin.settings.post>[0]
            options?: Parameters<typeof client.__admin.settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAdminShutdownKey() {
  return ['__admin', '/__admin/shutdown', 'POST'] as const
}

export function usePostAdminShutdown<
  TError = Exclude<Awaited<ReturnType<typeof client.__admin.shutdown.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.__admin.shutdown.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.__admin.shutdown.post>[0]
      options?: Parameters<typeof client.__admin.shutdown.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAdminShutdownKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.__admin.shutdown.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.__admin.shutdown.post>[0]
        options?: Parameters<typeof client.__admin.shutdown.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.__admin.shutdown.post>[0]
            options?: Parameters<typeof client.__admin.shutdown.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.__admin.shutdown.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
