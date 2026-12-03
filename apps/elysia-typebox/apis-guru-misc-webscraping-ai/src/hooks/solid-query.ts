import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createAccount<
  TData = Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.account.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.account.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAccountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.account.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAccountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createHtml<
  TData = Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.html.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.html.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHtmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.html.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getHtmlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSelected<
  TData = Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.selected.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.selected.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSelectedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.selected.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSelectedQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSelectedMultiple<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['selected-multiple']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSelectedMultipleQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['selected-multiple']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSelectedMultipleQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
