import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getPublicKey() {
  return ['public'] as const
}

export function getPublicApiVersioningTest202609WidgetsQueryKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets'] as const
}

export function getPublicApiVersioningTest202609WidgetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicApiVersioningTest202609WidgetsQueryKey>
  >({
    queryKey: getPublicApiVersioningTest202609WidgetsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.api.versioning.test['2026-09'].widgets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePublicApiVersioningTest202609Widgets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiVersioningTest202609WidgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicApiVersioningTest202609WidgetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicApiVersioningTest202609Widgets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiVersioningTest202609WidgetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicApiVersioningTest202609WidgetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostPublicApiVersioningTest202609WidgetsMutationKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets', 'POST'] as const
}

export function getPostPublicApiVersioningTest202609WidgetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>[0]
      options?: Parameters<
        (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPublicApiVersioningTest202609WidgetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.versioning.test['2026-09'].widgets.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostPublicApiVersioningTest202609Widgets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
          >[0]
          options?: Parameters<
            (typeof client.public.api.versioning.test)['2026-09']['widgets']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPublicApiVersioningTest202609WidgetsMutationOptions<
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

export function getPublicApiVersioningTest202609WidgetsWidgetIdQueryKey(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
) {
  return ['public', '/public/api/versioning/test/2026-09/widgets/{widgetId}', params] as const
}

export function getPublicApiVersioningTest202609WidgetsWidgetIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: Parameters<
    ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPublicApiVersioningTest202609WidgetsWidgetIdQueryKey>
  >({
    queryKey: getPublicApiVersioningTest202609WidgetsWidgetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.public.api.versioning.test['2026-09']
        .widgets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePublicApiVersioningTest202609WidgetsWidgetId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiVersioningTest202609WidgetsWidgetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPublicApiVersioningTest202609WidgetsWidgetIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePublicApiVersioningTest202609WidgetsWidgetId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPublicApiVersioningTest202609WidgetsWidgetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPublicApiVersioningTest202609WidgetsWidgetIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPublicApiVersioningTest202609WidgetsWidgetIdMutationKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets/{widgetId}', 'PUT'] as const
}

export function getPutPublicApiVersioningTest202609WidgetsWidgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPublicApiVersioningTest202609WidgetsWidgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.versioning.test['2026-09']
        .widgets(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPublicApiVersioningTest202609WidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPublicApiVersioningTest202609WidgetsWidgetIdMutationOptions<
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

export function getDeletePublicApiVersioningTest202609WidgetsWidgetIdMutationKey() {
  return ['public', '/public/api/versioning/test/2026-09/widgets/{widgetId}', 'DELETE'] as const
}

export function getDeletePublicApiVersioningTest202609WidgetsWidgetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePublicApiVersioningTest202609WidgetsWidgetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.public.api.versioning.test['2026-09']
        .widgets(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePublicApiVersioningTest202609WidgetsWidgetId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.public.api.versioning.test)['2026-09']['widgets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.public.api.versioning.test)['2026-09']['widgets']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePublicApiVersioningTest202609WidgetsWidgetIdMutationOptions<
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
