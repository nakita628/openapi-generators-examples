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

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4SpreadsheetsMutationKey() {
  return ['v4', '/v4/spreadsheets', 'POST'] as const
}

export function getPostV4SpreadsheetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.spreadsheets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.spreadsheets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.spreadsheets.post>[0]
      options?: Parameters<typeof client.v4.spreadsheets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SpreadsheetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.spreadsheets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Spreadsheets<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.spreadsheets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v4.spreadsheets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v4.spreadsheets.post>[0]
            options?: Parameters<typeof client.v4.spreadsheets.post>[1]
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
  const mutationDefaults = getPostV4SpreadsheetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SpreadsheetsSpreadsheetIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/spreadsheets/{spreadsheetId}', toValue(params), keyArgs] as const
}

export function getV4SpreadsheetsSpreadsheetIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV4SpreadsheetsSpreadsheetIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4SpreadsheetsSpreadsheetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4SpreadsheetsSpreadsheetIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV4SpreadsheetsSpreadsheetIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .spreadsheets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>[0]
  >,
) {
  return [
    'v4',
    '/v4/spreadsheets/{spreadsheetId}/developerMetadata/{metadataId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        .developerMetadata(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .spreadsheets(toValue(params))
          .developerMetadata(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchMutationKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/developerMetadata:search', 'POST'] as const
}

export function getPostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        ['developerMetadata:search'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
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
  const mutationDefaults = getPostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchMutationOptions<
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

export function getV4SpreadsheetsSpreadsheetIdValuesRangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/spreadsheets/{spreadsheetId}/values/{range}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV4SpreadsheetsSpreadsheetIdValuesRangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV4SpreadsheetsSpreadsheetIdValuesRangeQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        .values(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4SpreadsheetsSpreadsheetIdValuesRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4SpreadsheetsSpreadsheetIdValuesRangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4SpreadsheetsSpreadsheetIdValuesRangeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .spreadsheets(toValue(params))
          .values(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV4SpreadsheetsSpreadsheetIdValuesRangeMutationKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values/{range}', 'PUT'] as const
}

export function getPutV4SpreadsheetsSpreadsheetIdValuesRangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SpreadsheetsSpreadsheetIdValuesRangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        .values(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SpreadsheetsSpreadsheetIdValuesRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']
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
  const mutationDefaults = getPutV4SpreadsheetsSpreadsheetIdValuesRangeMutationOptions<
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

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearMutationKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchClear', 'POST'] as const
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        ['values:batchClear'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']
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
  const mutationDefaults = getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearMutationOptions<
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

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterMutationKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchClearByDataFilter', 'POST'] as const
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        ['values:batchClearByDataFilter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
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
  const mutationDefaults =
    getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterMutationOptions<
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

export function getV4SpreadsheetsSpreadsheetIdValuesBatchGetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/spreadsheets/{spreadsheetId}/values:batchGet',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV4SpreadsheetsSpreadsheetIdValuesBatchGetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4SpreadsheetsSpreadsheetIdValuesBatchGetQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        ['values:batchGet'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4SpreadsheetsSpreadsheetIdValuesBatchGet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV4SpreadsheetsSpreadsheetIdValuesBatchGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV4SpreadsheetsSpreadsheetIdValuesBatchGetQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .spreadsheets(toValue(params))
          ['values:batchGet'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterMutationKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchGetByDataFilter', 'POST'] as const
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        ['values:batchGetByDataFilter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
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
  const mutationDefaults =
    getPostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterMutationOptions<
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

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateMutationKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchUpdate', 'POST'] as const
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        ['values:batchUpdate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']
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
  const mutationDefaults = getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateMutationOptions<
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

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterMutationKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchUpdateByDataFilter', 'POST'] as const
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .spreadsheets(toValue(params))
        ['values:batchUpdateByDataFilter'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilter<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.spreadsheets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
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
  const mutationDefaults =
    getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterMutationOptions<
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
