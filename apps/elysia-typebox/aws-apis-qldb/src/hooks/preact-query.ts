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

export function getJournalS3ExportsKey() {
  return ['journal-s3-exports'] as const
}

export function getLedgersKey() {
  return ['ledgers'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getLedgersNameJournalKinesisStreamsStreamIdQueryKey(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
) {
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams/{streamId}', params, params2] as const
}

export function getLedgersNameJournalKinesisStreamsStreamIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLedgersNameJournalKinesisStreamsStreamIdQueryKey>
  >({
    queryKey: getLedgersNameJournalKinesisStreamsStreamIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ledgers(params)
        ['journal-kinesis-streams'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLedgersNameJournalKinesisStreamsStreamId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalKinesisStreamsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLedgersNameJournalKinesisStreamsStreamIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLedgersNameJournalKinesisStreamsStreamId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']>
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalKinesisStreamsStreamIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLedgersNameJournalKinesisStreamsStreamIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteLedgersNameJournalKinesisStreamsStreamIdMutationKey() {
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams/{streamId}', 'DELETE'] as const
}

export function getDeleteLedgersNameJournalKinesisStreamsStreamIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLedgersNameJournalKinesisStreamsStreamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ledgers(params)
        ['journal-kinesis-streams'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLedgersNameJournalKinesisStreamsStreamId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['delete']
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
  const mutationDefaults = getDeleteLedgersNameJournalKinesisStreamsStreamIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLedgersQueryKey(options?: Parameters<typeof client.ledgers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers', keyArgs] as const
}

export function getLedgersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.get>>['error'], null>,
>(options?: Parameters<typeof client.ledgers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLedgersQueryKey>
  >({
    queryKey: getLedgersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ledgers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLedgers<
  TData = Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ledgers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLedgersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLedgers<
  TData = Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ledgers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLedgersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLedgersMutationKey() {
  return ['ledgers', '/ledgers', 'POST'] as const
}

export function getPostLedgersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.ledgers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.ledgers.post>[0]
      options?: Parameters<typeof client.ledgers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLedgersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLedgers<
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.ledgers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.ledgers.post>[0]
          options?: Parameters<typeof client.ledgers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLedgersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLedgersNameQueryKey(params: Parameters<typeof client.ledgers>[0]) {
  return ['ledgers', '/ledgers/{name}', params] as const
}

export function getLedgersNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.ledgers>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLedgersNameQueryKey>
  >({
    queryKey: getLedgersNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ledgers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLedgersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledgers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLedgersNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLedgersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledgers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLedgersNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteLedgersNameMutationKey() {
  return ['ledgers', '/ledgers/{name}', 'DELETE'] as const
}

export function getDeleteLedgersNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ledgers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteLedgersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ledgers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.ledgers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteLedgersNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchLedgersNameMutationKey() {
  return ['ledgers', '/ledgers/{name}', 'PATCH'] as const
}

export function getPatchLedgersNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ledgers>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLedgersNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ledgers>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ledgers>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLedgersNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLedgersNameJournalS3ExportsExportIdQueryKey(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0],
) {
  return ['ledgers', '/ledgers/{name}/journal-s3-exports/{exportId}', params, params2] as const
}

export function getLedgersNameJournalS3ExportsExportIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  params2: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLedgersNameJournalS3ExportsExportIdQueryKey>
  >({
    queryKey: getLedgersNameJournalS3ExportsExportIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ledgers(params)
        ['journal-s3-exports'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLedgersNameJournalS3ExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalS3ExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLedgersNameJournalS3ExportsExportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLedgersNameJournalS3ExportsExportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>>,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalS3ExportsExportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLedgersNameJournalS3ExportsExportIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLedgersNameJournalS3ExportsQueryKey(
  params: Parameters<typeof client.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers/{name}/journal-s3-exports', params, keyArgs] as const
}

export function getLedgersNameJournalS3ExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLedgersNameJournalS3ExportsQueryKey>
  >({
    queryKey: getLedgersNameJournalS3ExportsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ledgers(params)
        ['journal-s3-exports'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLedgersNameJournalS3Exports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalS3ExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLedgersNameJournalS3ExportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLedgersNameJournalS3Exports<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalS3ExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLedgersNameJournalS3ExportsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLedgersNameJournalS3ExportsMutationKey() {
  return ['ledgers', '/ledgers/{name}/journal-s3-exports', 'POST'] as const
}

export function getPostLedgersNameJournalS3ExportsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLedgersNameJournalS3ExportsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers(params)['journal-s3-exports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLedgersNameJournalS3Exports<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLedgersNameJournalS3ExportsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLedgersNameBlockMutationKey() {
  return ['ledgers', '/ledgers/{name}/block', 'POST'] as const
}

export function getPostLedgersNameBlockMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['block']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLedgersNameBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers(params).block.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLedgersNameBlock<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['block']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['block']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ledgers>['block']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLedgersNameBlockMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLedgersNameDigestMutationKey() {
  return ['ledgers', '/ledgers/{name}/digest', 'POST'] as const
}

export function getPostLedgersNameDigestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['digest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['digest']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLedgersNameDigestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers(params).digest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLedgersNameDigest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['digest']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['digest']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ledgers>['digest']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLedgersNameDigestMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLedgersNameRevisionMutationKey() {
  return ['ledgers', '/ledgers/{name}/revision', 'POST'] as const
}

export function getPostLedgersNameRevisionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['revision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['revision']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLedgersNameRevisionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers(params).revision.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLedgersNameRevision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['revision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['revision']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[0]
          options?: Parameters<ReturnType<typeof client.ledgers>['revision']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLedgersNameRevisionMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLedgersNameJournalKinesisStreamsQueryKey(
  params: Parameters<typeof client.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams', params, keyArgs] as const
}

export function getLedgersNameJournalKinesisStreamsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLedgersNameJournalKinesisStreamsQueryKey>
  >({
    queryKey: getLedgersNameJournalKinesisStreamsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ledgers(params)
        ['journal-kinesis-streams'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLedgersNameJournalKinesisStreams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalKinesisStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLedgersNameJournalKinesisStreamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLedgersNameJournalKinesisStreams<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLedgersNameJournalKinesisStreamsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLedgersNameJournalKinesisStreamsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLedgersNameJournalKinesisStreamsMutationKey() {
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams', 'POST'] as const
}

export function getPostLedgersNameJournalKinesisStreamsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLedgersNameJournalKinesisStreamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .ledgers(params)
        ['journal-kinesis-streams'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLedgersNameJournalKinesisStreams<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']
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
  const mutationDefaults = getPostLedgersNameJournalKinesisStreamsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJournalS3ExportsQueryKey(
  options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['journal-s3-exports', '/journal-s3-exports', keyArgs] as const
}

export function getJournalS3ExportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJournalS3ExportsQueryKey>
  >({
    queryKey: getJournalS3ExportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['journal-s3-exports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJournalS3Exports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJournalS3ExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJournalS3ExportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJournalS3Exports<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJournalS3ExportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJournalS3ExportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchLedgersNamePermissionsModeMutationKey() {
  return ['ledgers', '/ledgers/{name}/permissions-mode', 'PATCH'] as const
}

export function getPatchLedgersNamePermissionsModeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.ledgers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchLedgersNamePermissionsModeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ledgers(params)['permissions-mode'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLedgersNamePermissionsMode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.ledgers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.ledgers>['permissions-mode']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchLedgersNamePermissionsModeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
