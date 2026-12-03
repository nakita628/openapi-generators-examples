import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0]
  >,
) {
  return [
    'ledgers',
    '/ledgers/{name}/journal-kinesis-streams/{streamId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getLedgersNameJournalKinesisStreamsStreamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLedgersNameJournalKinesisStreamsStreamIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ledgers(toValue(params))
        ['journal-kinesis-streams'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLedgersNameJournalKinesisStreamsStreamIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getLedgersNameJournalKinesisStreamsStreamIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ledgers(toValue(params))
          ['journal-kinesis-streams'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0]
  >,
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
        .ledgers(toValue(params))
        ['journal-kinesis-streams'](toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getLedgersQueryOptions(options?: Parameters<typeof client.ledgers.get>[0]) {
  return {
    queryKey: getLedgersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ledgers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLedgers<
  TData = Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ledgers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ledgers.get>>, { error: null }>['data'],
          ReturnType<typeof getLedgersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ledgers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLedgersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ledgers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.ledgers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.ledgers.post>[0]
            options?: Parameters<typeof client.ledgers.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getLedgersNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
) {
  return ['ledgers', '/ledgers/{name}', toValue(params)] as const
}

export function getLedgersNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: Parameters<ReturnType<typeof client.ledgers>['get']>[0],
) {
  return {
    queryKey: computed(() => getLedgersNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ledgers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLedgersName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ledgers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLedgersNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ledgers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLedgersNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ledgers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteLedgersNameMutationKey() {
  return ['ledgers', '/ledgers/{name}', 'DELETE'] as const
}

export function getDeleteLedgersNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
      const { data, error } = await client.ledgers(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
      const { data, error } = await client.ledgers(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchLedgersName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ledgers>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0]>,
) {
  return [
    'ledgers',
    '/ledgers/{name}/journal-s3-exports/{exportId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getLedgersNameJournalS3ExportsExportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getLedgersNameJournalS3ExportsExportIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ledgers(toValue(params))
        ['journal-s3-exports'](toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLedgersNameJournalS3ExportsExportIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLedgersNameJournalS3ExportsExportIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ledgers(toValue(params))
          ['journal-s3-exports'](toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLedgersNameJournalS3ExportsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers/{name}/journal-s3-exports', toValue(params), keyArgs] as const
}

export function getLedgersNameJournalS3ExportsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>[0],
) {
  return {
    queryKey: computed(() => getLedgersNameJournalS3ExportsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ledgers(toValue(params))
        ['journal-s3-exports'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ledgers>['journal-s3-exports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLedgersNameJournalS3ExportsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLedgersNameJournalS3ExportsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ledgers(toValue(params))
          ['journal-s3-exports'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
      const { data, error } = await client
        .ledgers(toValue(params))
        ['journal-s3-exports'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
      const { data, error } = await client.ledgers(toValue(params)).block.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
      const { data, error } = await client.ledgers(toValue(params)).digest.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
      const { data, error } = await client.ledgers(toValue(params)).revision.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ledgers', '/ledgers/{name}/journal-kinesis-streams', toValue(params), keyArgs] as const
}

export function getLedgersNameJournalKinesisStreamsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: Parameters<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>[0],
) {
  return {
    queryKey: computed(() => getLedgersNameJournalKinesisStreamsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ledgers(toValue(params))
        ['journal-kinesis-streams'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getLedgersNameJournalKinesisStreamsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getLedgersNameJournalKinesisStreamsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ledgers(toValue(params))
          ['journal-kinesis-streams'].get({
            ...clientOptions,
            fetch: { ...clientOptions?.fetch, signal },
          })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
        .ledgers(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ledgers>['journal-kinesis-streams']['post']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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

export function getJournalS3ExportsQueryOptions(
  options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0],
) {
  return {
    queryKey: getJournalS3ExportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['journal-s3-exports'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['journal-s3-exports']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getJournalS3ExportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['journal-s3-exports']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJournalS3ExportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['journal-s3-exports'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
) {
  return ['tags', '/tags/{resourceArn}', toValue(params)] as const
}

export function getTagsResourceArnQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return {
    queryKey: computed(() => getTagsResourceArnQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .tags(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTagsResourceArnQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .tags(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>) {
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
      const { data, error } = await client.tags(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.tags>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>) {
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
      const { data, error } = await client
        .ledgers(toValue(params))
        ['permissions-mode'].patch(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.ledgers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
