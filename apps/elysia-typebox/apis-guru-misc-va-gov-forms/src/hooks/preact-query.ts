import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFormsKey() {
  return ['forms'] as const
}

export function getFormsQueryKey(options?: Parameters<typeof client.forms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forms', '/forms', keyArgs] as const
}

export function getFormsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(options?: Parameters<typeof client.forms.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormsQueryKey>
  >({
    queryKey: getFormsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useForms<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseForms<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getFormsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFormsFormNameQueryKey(params: Parameters<typeof client.forms>[0]) {
  return ['forms', '/forms/{form_name}', params] as const
}

export function getFormsFormNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.forms>[0],
  options?: Parameters<ReturnType<typeof client.forms>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getFormsFormNameQueryKey>
  >({
    queryKey: getFormsFormNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .forms(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useFormsFormName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.forms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsFormNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFormsFormNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFormsFormName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.forms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFormsFormNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFormsFormNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
