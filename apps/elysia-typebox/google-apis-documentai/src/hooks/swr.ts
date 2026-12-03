import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1beta3Key() {
  return ['v1beta3'] as const
}

export function getGetV1beta3NameKey(
  params: Parameters<typeof client.v1beta3>[0],
  options?: Parameters<ReturnType<typeof client.v1beta3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{name}', params, keyArgs] as const
}

export function useGetV1beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1beta3NameKey() {
  return ['v1beta3', '/v1beta3/{name}', 'DELETE'] as const
}

export function useDeleteV1beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1beta3>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1beta3NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta3>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta3(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta3NameLocationsKey(
  params: Parameters<typeof client.v1beta3>[0],
  options?: Parameters<ReturnType<typeof client.v1beta3>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{name}/locations', params, keyArgs] as const
}

export function useGetV1beta3NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta3NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta3ParentEvaluationsKey(
  params: Parameters<typeof client.v1beta3>[0],
  options?: Parameters<ReturnType<typeof client.v1beta3>['evaluations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/evaluations', params, keyArgs] as const
}

export function useGetV1beta3ParentEvaluations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['evaluations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentEvaluationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).evaluations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta3ParentEvaluations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['evaluations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentEvaluationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['evaluations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).evaluations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta3ParentProcessorTypesKey(
  params: Parameters<typeof client.v1beta3>[0],
  options?: Parameters<ReturnType<typeof client.v1beta3>['processorTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/processorTypes', params, keyArgs] as const
}

export function useGetV1beta3ParentProcessorTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['processorTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentProcessorTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).processorTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta3ParentProcessorTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['processorTypes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentProcessorTypesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorTypes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).processorTypes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1beta3ParentProcessorVersionsKey(
  params: Parameters<typeof client.v1beta3>[0],
  options?: Parameters<ReturnType<typeof client.v1beta3>['processorVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/processorVersions', params, keyArgs] as const
}

export function useGetV1beta3ParentProcessorVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['processorVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentProcessorVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).processorVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta3ParentProcessorVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['processorVersions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentProcessorVersionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).processorVersions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta3ParentProcessorVersionsImportProcessorVersionKey() {
  return ['v1beta3', '/v1beta3/{parent}/processorVersions:importProcessorVersion', 'POST'] as const
}

export function usePostV1beta3ParentProcessorVersionsImportProcessorVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta3ParentProcessorVersionsImportProcessorVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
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
              ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta3>['processorVersions:importProcessorVersion']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1beta3(params)
          ['processorVersions:importProcessorVersion'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1beta3ParentProcessorVersionsTrainKey() {
  return ['v1beta3', '/v1beta3/{parent}/processorVersions:train', 'POST'] as const
}

export function usePostV1beta3ParentProcessorVersionsTrain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1beta3>['processorVersions:train']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta3ParentProcessorVersionsTrainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta3>['processorVersions:train']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1beta3>['processorVersions:train']['post']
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
              ReturnType<typeof client.v1beta3>['processorVersions:train']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1beta3>['processorVersions:train']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1beta3(params)
          ['processorVersions:train'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1beta3ParentProcessorsKey(
  params: Parameters<typeof client.v1beta3>[0],
  options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta3', '/v1beta3/{parent}/processors', params, keyArgs] as const
}

export function useGetV1beta3ParentProcessors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentProcessorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).processors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1beta3ParentProcessors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1beta3ParentProcessorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1beta3(params).processors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1beta3ParentProcessorsKey() {
  return ['v1beta3', '/v1beta3/{parent}/processors', 'POST'] as const
}

export function usePostV1beta3ParentProcessors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1beta3ParentProcessorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1beta3>['processors']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta3>['processors']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1beta3(params).processors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
