import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getJsonKey() {
  return ['json'] as const
}

export function getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey(
  params: Parameters<typeof client.json.email>[0],
  params2: Parameters<ReturnType<typeof client.json.email>>[0],
) {
  return ['json', '/json/email/{YOUR_API_KEY_HERE}/{USER_EMAIL_HERE}', params, params2] as const
}

export function getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.email>[0],
  params2: Parameters<ReturnType<typeof client.json.email>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.json.email>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey>
  >({
    queryKey: getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.json
        .email(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJsonEmailYOURAPIKEYHEREUSEREMAILHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.email>[0],
  params2: Parameters<ReturnType<typeof client.json.email>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.email>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJsonEmailYOURAPIKEYHEREUSEREMAILHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.email>[0],
  params2: Parameters<ReturnType<typeof client.json.email>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.email>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.email>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJsonEmailYOURAPIKEYHEREUSEREMAILHEREQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey(
  params: Parameters<typeof client.json.phone>[0],
  params2: Parameters<ReturnType<typeof client.json.phone>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'json',
    '/json/phone/{YOUR_API_KEY_HERE}/{USER_PHONE_HERE}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.phone>[0],
  params2: Parameters<ReturnType<typeof client.json.phone>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey>
  >({
    queryKey: getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.json
        .phone(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJsonPhoneYOURAPIKEYHEREUSERPHONEHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.phone>[0],
  params2: Parameters<ReturnType<typeof client.json.phone>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJsonPhoneYOURAPIKEYHEREUSERPHONEHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.phone>[0],
  params2: Parameters<ReturnType<typeof client.json.phone>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.phone>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.phone>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJsonPhoneYOURAPIKEYHEREUSERPHONEHEREQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getJsonUrlYOURAPIKEYHEREURLHEREQueryKey(
  params: Parameters<typeof client.json.url>[0],
  params2: Parameters<ReturnType<typeof client.json.url>>[0],
) {
  return ['json', '/json/url/{YOUR_API_KEY_HERE}/{URL_HERE}', params, params2] as const
}

export function getJsonUrlYOURAPIKEYHEREURLHEREQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.url>[0],
  params2: Parameters<ReturnType<typeof client.json.url>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.json.url>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJsonUrlYOURAPIKEYHEREURLHEREQueryKey>
  >({
    queryKey: getJsonUrlYOURAPIKEYHEREURLHEREQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.json
        .url(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJsonUrlYOURAPIKEYHEREURLHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.url>[0],
  params2: Parameters<ReturnType<typeof client.json.url>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJsonUrlYOURAPIKEYHEREURLHEREQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.url>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJsonUrlYOURAPIKEYHEREURLHEREQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJsonUrlYOURAPIKEYHEREURLHERE<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.json.url>[0],
  params2: Parameters<ReturnType<typeof client.json.url>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.json.url>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJsonUrlYOURAPIKEYHEREURLHEREQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.json.url>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJsonUrlYOURAPIKEYHEREURLHEREQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
