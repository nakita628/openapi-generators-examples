import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getCharityOrgKey() {
  return ['charity_org'] as const
}

export function getCharityOrgQueryKey(options: Parameters<typeof client.charity_org.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['charity_org', '/charity_org', keyArgs] as const
}

export function getCharityOrgQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity_org.get>>['error'], null>,
>(options: Parameters<typeof client.charity_org.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCharityOrgQueryKey>
  >({
    queryKey: getCharityOrgQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.charity_org.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCharityOrg<
  TData = Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity_org.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCharityOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity_org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getCharityOrgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCharityOrg<
  TData = Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity_org.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCharityOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity_org.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getCharityOrgQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCharityOrgCharityOrgIdQueryKey(
  params: Parameters<typeof client.charity_org>[0],
) {
  return ['charity_org', '/charity_org/{charity_org_id}', params] as const
}

export function getCharityOrgCharityOrgIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.charity_org>[0],
  options: Parameters<ReturnType<typeof client.charity_org>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCharityOrgCharityOrgIdQueryKey>
  >({
    queryKey: getCharityOrgCharityOrgIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .charity_org(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCharityOrgCharityOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.charity_org>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCharityOrgCharityOrgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.charity_org>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCharityOrgCharityOrgIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCharityOrgCharityOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.charity_org>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCharityOrgCharityOrgIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.charity_org>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCharityOrgCharityOrgIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
