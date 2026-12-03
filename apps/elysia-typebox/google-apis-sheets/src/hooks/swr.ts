import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4SpreadsheetsKey() {
  return ['v4', '/v4/spreadsheets', 'POST'] as const
}

export function usePostV4Spreadsheets<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.spreadsheets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v4.spreadsheets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v4.spreadsheets.post>[0]
      options?: Parameters<typeof client.v4.spreadsheets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SpreadsheetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v4.spreadsheets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v4.spreadsheets.post>[0]
        options?: Parameters<typeof client.v4.spreadsheets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v4.spreadsheets.post>[0]
            options?: Parameters<typeof client.v4.spreadsheets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v4.spreadsheets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SpreadsheetsSpreadsheetIdKey(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/spreadsheets/{spreadsheetId}', params, keyArgs] as const
}

export function useGetV4SpreadsheetsSpreadsheetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.spreadsheets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SpreadsheetsSpreadsheetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4.spreadsheets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdKey(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  params2: Parameters<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>[0],
) {
  return [
    'v4',
    '/v4/spreadsheets/{spreadsheetId}/developerMetadata/{metadataId}',
    params,
    params2,
  ] as const
}

export function useGetV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  params2: Parameters<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          .developerMetadata(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  params2: Parameters<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdDeveloperMetadataMetadataIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          .developerMetadata(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/developerMetadata:search', 'POST'] as const
}

export function usePostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SpreadsheetsSpreadsheetIdDeveloperMetadataSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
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
              ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['developerMetadata:search']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['developerMetadata:search'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SpreadsheetsSpreadsheetIdValuesRangeKey(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  params2: Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/spreadsheets/{spreadsheetId}/values/{range}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV4SpreadsheetsSpreadsheetIdValuesRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  params2: Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdValuesRangeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          .values(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SpreadsheetsSpreadsheetIdValuesRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  params2: Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdValuesRangeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          .values(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV4SpreadsheetsSpreadsheetIdValuesRangeKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values/{range}', 'PUT'] as const
}

export function usePutV4SpreadsheetsSpreadsheetIdValuesRange<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  params2: Parameters<ReturnType<typeof client.v4.spreadsheets>['values']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV4SpreadsheetsSpreadsheetIdValuesRangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']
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
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v4.spreadsheets>['values']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          .values(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchClear', 'POST'] as const
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']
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
              ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchClear']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['values:batchClear'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchClearByDataFilter', 'POST'] as const
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SpreadsheetsSpreadsheetIdValuesBatchClearByDataFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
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
              ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchClearByDataFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['values:batchClearByDataFilter'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV4SpreadsheetsSpreadsheetIdValuesBatchGetKey(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchGet', params, keyArgs] as const
}

export function useGetV4SpreadsheetsSpreadsheetIdValuesBatchGet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdValuesBatchGetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['values:batchGet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV4SpreadsheetsSpreadsheetIdValuesBatchGet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV4SpreadsheetsSpreadsheetIdValuesBatchGetKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGet']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['values:batchGet'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchGetByDataFilter', 'POST'] as const
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilter<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SpreadsheetsSpreadsheetIdValuesBatchGetByDataFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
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
              ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchGetByDataFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['values:batchGetByDataFilter'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchUpdate', 'POST'] as const
}

export function usePostV4SpreadsheetsSpreadsheetIdValuesBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']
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
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['values:batchUpdate'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterKey() {
  return ['v4', '/v4/spreadsheets/{spreadsheetId}/values:batchUpdateByDataFilter', 'POST'] as const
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
>(
  params: Parameters<typeof client.v4.spreadsheets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV4SpreadsheetsSpreadsheetIdValuesBatchUpdateByDataFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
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
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v4.spreadsheets>['values:batchUpdateByDataFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v4
          .spreadsheets(params)
          ['values:batchUpdateByDataFilter'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
