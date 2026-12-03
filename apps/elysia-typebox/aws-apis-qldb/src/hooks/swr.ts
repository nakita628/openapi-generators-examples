import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getJournalS3ExportsKey() {
  return ['journal-s3-exports'] as const
}

export function getLedgersKey() {
  return ['ledgers'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getGetLedgersNameJournalKinesisStreamsStreamIdKey(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
) {
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams/{streamId}', params, params2] as const
}

export function useGetLedgersNameJournalKinesisStreamsStreamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalKinesisStreamsStreamIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-kinesis-streams'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLedgersNameJournalKinesisStreamsStreamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalKinesisStreamsStreamIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-kinesis-streams'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLedgersNameJournalKinesisStreamsStreamIdKey() {
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams/{streamId}', 'DELETE'] as const
}

export function useDeleteLedgersNameJournalKinesisStreamsStreamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLedgersNameJournalKinesisStreamsStreamIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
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
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-kinesis-streams'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLedgersKey(options?: Parameters<typeof client.ledgers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers', keyArgs] as const
}

export function useGetLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ledgers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ledgers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ledgers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ledgers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLedgersKey() {
  return ['ledgers', '/ledgers', 'POST'] as const
}

export function usePostLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ledgers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ledgers.post>[0]
      options?: Parameters<typeof client.ledgers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLedgersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ledgers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ledgers.post>[0]
        options?: Parameters<typeof client.ledgers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ledgers.post>[0]
            options?: Parameters<typeof client.ledgers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ledgers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLedgersNameKey(params: Parameters<typeof client.ledgers>[0]) {
  return ['ledgers', '/ledgers/{name}', params] as const
}

export function useGetLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledgers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLedgersNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ledgers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledgers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLedgersNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ledgers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteLedgersNameKey() {
  return ['ledgers', '/ledgers/{name}', 'DELETE'] as const
}

export function useDeleteLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ledgers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteLedgersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ledgers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ledgers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ledgers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ledgers(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchLedgersNameKey() {
  return ['ledgers', '/ledgers/{name}', 'PATCH'] as const
}

export function usePatchLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLedgersNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ledgers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ledgers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ledgers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLedgersNameJournalS3ExportsExportIdKey(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0],
) {
  return ['ledgers', '/ledgers/{name}/journal-s3-exports/{exportId}', params, params2] as const
}

export function useGetLedgersNameJournalS3ExportsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalS3ExportsExportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-s3-exports'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLedgersNameJournalS3ExportsExportId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalS3ExportsExportIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-s3-exports'](params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLedgersNameJournalS3ExportsKey(
  params: Parameters<typeof client.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers/{name}/journal-s3-exports', params, keyArgs] as const
}

export function useGetLedgersNameJournalS3Exports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalS3ExportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-s3-exports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLedgersNameJournalS3Exports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalS3ExportsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-s3-exports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLedgersNameJournalS3ExportsKey() {
  return ['ledgers', '/ledgers/{name}/journal-s3-exports', 'POST'] as const
}

export function usePostLedgersNameJournalS3Exports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLedgersNameJournalS3ExportsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-s3-exports'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLedgersNameBlockKey() {
  return ['ledgers', '/ledgers/{name}/block', 'POST'] as const
}

export function usePostLedgersNameBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['block']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLedgersNameBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['block']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ledgers(params).block.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLedgersNameDigestKey() {
  return ['ledgers', '/ledgers/{name}/digest', 'POST'] as const
}

export function usePostLedgersNameDigest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['digest']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['digest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLedgersNameDigestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['digest']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ledgers(params).digest.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLedgersNameRevisionKey() {
  return ['ledgers', '/ledgers/{name}/revision', 'POST'] as const
}

export function usePostLedgersNameRevision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['revision']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['revision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLedgersNameRevisionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['revision']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[0]
            options?: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ledgers(params).revision.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLedgersNameJournalKinesisStreamsKey(
  params: Parameters<typeof client.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams', params, keyArgs] as const
}

export function useGetLedgersNameJournalKinesisStreams<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalKinesisStreamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-kinesis-streams'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLedgersNameJournalKinesisStreams<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLedgersNameJournalKinesisStreamsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-kinesis-streams'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLedgersNameJournalKinesisStreamsKey() {
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams', 'POST'] as const
}

export function usePostLedgersNameJournalKinesisStreams<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLedgersNameJournalKinesisStreamsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']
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
              ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ledgers(params)
          ['journal-kinesis-streams'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetJournalS3ExportsKey(
  options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['journal-s3-exports', '/journal-s3-exports', keyArgs] as const
}

export function useGetJournalS3Exports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalS3ExportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['journal-s3-exports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetJournalS3Exports<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetJournalS3ExportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['journal-s3-exports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetTagsResourceArnKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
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
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function getPatchLedgersNamePermissionsModeKey() {
  return ['ledgers', '/ledgers/{name}/permissions-mode', 'PATCH'] as const
}

export function usePatchLedgersNamePermissionsMode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchLedgersNamePermissionsModeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .ledgers(params)
          ['permissions-mode'].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
