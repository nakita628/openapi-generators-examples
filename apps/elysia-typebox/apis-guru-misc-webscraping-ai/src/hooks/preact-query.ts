import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getAccountKey() {
  return ['account'] as const
}

export function getHtmlKey() {
  return ['html'] as const
}

export function getSelectedKey() {
  return ['selected'] as const
}

export function getSelectedMultipleKey() {
  return ['selected-multiple'] as const
}

export function getAccountQueryKey() {
  return ['account', '/account'] as const
}

export function getAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(options?: Parameters<typeof client.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAccountQueryKey>
  >({
    queryKey: getAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHtmlQueryKey(options: Parameters<typeof client.html.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['html', '/html', keyArgs] as const
}

export function getHtmlQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.html.get>>['error'], null>,
>(options: Parameters<typeof client.html.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHtmlQueryKey>
  >({
    queryKey: getHtmlQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.html.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHtml<
  TData = Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.html.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getHtmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHtml<
  TData = Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.html.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHtmlQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.html.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getHtmlQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSelectedQueryKey(options: Parameters<typeof client.selected.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['selected', '/selected', keyArgs] as const
}

export function getSelectedQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.selected.get>>['error'], null>,
>(options: Parameters<typeof client.selected.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSelectedQueryKey>
  >({
    queryKey: getSelectedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.selected.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSelected<
  TData = Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.selected.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSelectedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.selected.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSelectedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelected<
  TData = Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.selected.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSelectedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.selected.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSelectedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSelectedMultipleQueryKey(
  options: Parameters<(typeof client)['selected-multiple']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['selected-multiple', '/selected-multiple', keyArgs] as const
}

export function getSelectedMultipleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['selected-multiple']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSelectedMultipleQueryKey>
  >({
    queryKey: getSelectedMultipleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['selected-multiple'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSelectedMultiple<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelectedMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['selected-multiple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getSelectedMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSelectedMultiple<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSelectedMultipleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['selected-multiple']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getSelectedMultipleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
