import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectCharityOrg<
  TData = Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.charity_org.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.charity_org.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCharityOrgQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.charity_org.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getCharityOrgQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectCharityOrgCharityOrgId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.charity_org>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.charity_org>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getCharityOrgCharityOrgIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
