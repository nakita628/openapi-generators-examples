import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmImports202609QueryKey(
  options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/imports/2026-09', keyArgs] as const
}

export function getCrmImports202609QueryOptions(
  options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0],
) {
  return {
    queryKey: getCrmImports202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.imports['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmImports202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmImports202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crm.imports)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCrmImports202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.imports['2026-09'].get({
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

export function getPostCrmImports202609MutationKey() {
  return ['crm', '/crm/imports/2026-09', 'POST'] as const
}

export function getPostCrmImports202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.crm.imports)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.crm.imports)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmImports202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.imports['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmImports202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crm.imports)['2026-09']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.crm.imports)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.crm.imports)['2026-09']['post']>[1]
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
  const mutationDefaults = getPostCrmImports202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmImports202609ImportIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>,
) {
  return ['crm', '/crm/imports/2026-09/{importId}', toValue(params)] as const
}

export function getCrmImports202609ImportIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmImports202609ImportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.imports['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmImports202609ImportId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmImports202609ImportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmImports202609ImportIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.imports['2026-09'](toValue(params)).get({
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

export function getPostCrmImports202609ImportIdCancelMutationKey() {
  return ['crm', '/crm/imports/2026-09/{importId}/cancel', 'POST'] as const
}

export function getPostCrmImports202609ImportIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrmImports202609ImportIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.imports['2026-09'](toValue(params)).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCrmImports202609ImportIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.imports)['2026-09']>['cancel']['post']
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
  const mutationDefaults = getPostCrmImports202609ImportIdCancelMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCrmImports202609ImportIdErrorsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['crm', '/crm/imports/2026-09/{importId}/errors', toValue(params), keyArgs] as const
}

export function getCrmImports202609ImportIdErrorsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0],
) {
  return {
    queryKey: computed(() => getCrmImports202609ImportIdErrorsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.crm.imports['2026-09'](toValue(params)).errors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCrmImports202609ImportIdErrors<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.crm.imports)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCrmImports202609ImportIdErrorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.crm.imports)['2026-09']>['errors']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCrmImports202609ImportIdErrorsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.crm.imports['2026-09'](toValue(params)).errors.get({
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
