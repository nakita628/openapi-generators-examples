import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createForms<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getFormsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forms.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createFormsFormName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.forms>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getFormsFormNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forms>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFormsFormNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
