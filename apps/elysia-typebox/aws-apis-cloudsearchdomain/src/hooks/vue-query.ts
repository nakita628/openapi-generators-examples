import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function get_20130101Key() {
  return ['2013-01-01'] as const
}

export function get20130101SearchFormatSdkPrettyTrueQQueryKey(
  options: Parameters<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-01-01', '/2013-01-01/search#format=sdk&pretty=true&q', keyArgs] as const
}

export function get20130101SearchFormatSdkPrettyTrueQQueryOptions(
  options: Parameters<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>[0],
) {
  return {
    queryKey: get20130101SearchFormatSdkPrettyTrueQQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-01-01']['search#format=sdk&pretty=true&q'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function use20130101SearchFormatSdkPrettyTrueQ<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130101SearchFormatSdkPrettyTrueQQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2013-01-01']['search#format=sdk&pretty=true&q']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130101SearchFormatSdkPrettyTrueQQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-01-01']['search#format=sdk&pretty=true&q'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20130101SuggestFormatSdkPrettyTrueQSuggesterQueryKey(
  options: Parameters<
    (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-01-01', '/2013-01-01/suggest#format=sdk&pretty=true&q&suggester', keyArgs] as const
}

export function get20130101SuggestFormatSdkPrettyTrueQSuggesterQueryOptions(
  options: Parameters<
    (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
  >[0],
) {
  return {
    queryKey: get20130101SuggestFormatSdkPrettyTrueQSuggesterQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2013-01-01'][
        'suggest#format=sdk&pretty=true&q&suggester'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function use20130101SuggestFormatSdkPrettyTrueQSuggester<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20130101SuggestFormatSdkPrettyTrueQSuggesterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-01-01']['suggest#format=sdk&pretty=true&q&suggester']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: get20130101SuggestFormatSdkPrettyTrueQSuggesterQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2013-01-01'][
          'suggest#format=sdk&pretty=true&q&suggester'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPost20130101DocumentsBatchFormatSdkContentTypeMutationKey() {
  return ['2013-01-01', '/2013-01-01/documents/batch#format=sdk&Content-Type', 'POST'] as const
}

export function getPost20130101DocumentsBatchFormatSdkContentTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
      >[0]
      options: Parameters<
        (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130101DocumentsBatchFormatSdkContentTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-01-01'].documents[
        'batch#format=sdk&Content-Type'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
            >[0]
            options: Parameters<
              (typeof client)['2013-01-01']['documents']['batch#format=sdk&Content-Type']['post']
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
  const mutationDefaults = getPost20130101DocumentsBatchFormatSdkContentTypeMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
