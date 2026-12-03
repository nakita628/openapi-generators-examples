import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20130101Key() {
  return ['2013-01-01'] as const
}

export function getGet20130101SearchFormatSdkPrettyTrueQKey(
  options: Parameters<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-01-01', '/2013-01-01/search#format=sdk&pretty=true&q', keyArgs] as const
}

export function useGet20130101SearchFormatSdkPrettyTrueQ<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130101SearchFormatSdkPrettyTrueQKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-01-01']['search#format=sdk&pretty=true&q'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130101SearchFormatSdkPrettyTrueQ<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130101SearchFormatSdkPrettyTrueQKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-01-01']['search#format=sdk&pretty=true&q'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20130101SuggestFormatSdkPrettyTrueQSuggesterKey(
  options: Parameters<
    (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-01-01', '/2013-01-01/suggest#format=sdk&pretty=true&q&suggester', keyArgs] as const
}

export function useGet20130101SuggestFormatSdkPrettyTrueQSuggester<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130101SuggestFormatSdkPrettyTrueQSuggesterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20130101SuggestFormatSdkPrettyTrueQSuggester<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20130101SuggestFormatSdkPrettyTrueQSuggesterKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20130101DocumentsBatchFormatSdkContentTypeKey() {
  return ['2013-01-01', '/2013-01-01/documents/batch#format=sdk&Content-Type', 'POST'] as const
}

export function usePost20130101DocumentsBatchFormatSdkContentType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
      >[0]
      options: Parameters<
        (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20130101DocumentsBatchFormatSdkContentTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
        >[0]
        options: Parameters<
          (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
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
              (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
            >[0]
            options: Parameters<
              (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['2013-01-01'].documents[
          'batch#format=sdk&Content-Type'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
