import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getFormsKey() {
  return ['forms'] as const
}

export function getFormsQueryKey(options?: Parameters<typeof client.forms.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['forms', '/forms', keyArgs] as const
}

export function getFormsQueryOptions(options?: Parameters<typeof client.forms.get>[0]) {
  return {
    queryKey: getFormsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.forms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useForms<
  TData = Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.forms.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.forms.get>>, { error: null }>['data'],
          ReturnType<typeof getFormsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.forms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFormsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.forms.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFormsFormNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.forms>[0]>,
) {
  return ['forms', '/forms/{form_name}', toValue(params)] as const
}

export function getFormsFormNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.forms>[0]>,
  options?: Parameters<ReturnType<typeof client.forms>['get']>[0],
) {
  return {
    queryKey: computed(() => getFormsFormNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .forms(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFormsFormName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.forms>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.forms>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFormsFormNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.forms>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFormsFormNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .forms(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
