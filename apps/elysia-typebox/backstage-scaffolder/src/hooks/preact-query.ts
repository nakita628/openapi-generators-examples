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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2TemplatesNamespaceKindNameParameterSchemaQueryKey(
  params: Parameters<typeof client.v2.templates>[0],
  params2: Parameters<ReturnType<typeof client.v2.templates>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.templates>>>[0],
) {
  return [
    'v2',
    '/v2/templates/{namespace}/{kind}/{name}/parameter-schema',
    params,
    params2,
    params3,
  ] as const
}

export function getV2TemplatesNamespaceKindNameParameterSchemaQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.templates>[0],
  params2: Parameters<ReturnType<typeof client.v2.templates>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.templates>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TemplatesNamespaceKindNameParameterSchemaQueryKey>
  >({
    queryKey: getV2TemplatesNamespaceKindNameParameterSchemaQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .templates(params)(params2)(params3)
        ['parameter-schema'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TemplatesNamespaceKindNameParameterSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.templates>[0],
  params2: Parameters<ReturnType<typeof client.v2.templates>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.templates>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.templates>>
              >['parameter-schema']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TemplatesNamespaceKindNameParameterSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TemplatesNamespaceKindNameParameterSchemaQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TemplatesNamespaceKindNameParameterSchema<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.templates>[0],
  params2: Parameters<ReturnType<typeof client.v2.templates>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.templates>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.templates>>
              >['parameter-schema']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TemplatesNamespaceKindNameParameterSchemaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TemplatesNamespaceKindNameParameterSchemaQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActionsQueryKey() {
  return ['v2', '/v2/actions'] as const
}

export function getV2ActionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actions.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.actions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActionsQueryKey>
  >({
    queryKey: getV2ActionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Actions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Actions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2TasksQueryKey(options?: Parameters<typeof client.v2.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tasks', keyArgs] as const
}

export function getV2TasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TasksQueryKey>
  >({
    queryKey: getV2TasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Tasks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Tasks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2TasksMutationKey() {
  return ['v2', '/v2/tasks', 'POST'] as const
}

export function getPostV2TasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.tasks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.tasks.post>[0]
      options?: Parameters<typeof client.v2.tasks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.tasks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tasks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.tasks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.tasks.post>[0]
          options?: Parameters<typeof client.v2.tasks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TasksTaskIdQueryKey(params: Parameters<typeof client.v2.tasks>[0]) {
  return ['v2', '/v2/tasks/{taskId}', params] as const
}

export function getV2TasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: Parameters<ReturnType<typeof client.v2.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TasksTaskIdQueryKey>
  >({
    queryKey: getV2TasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2TasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TasksTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TasksTaskIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2TasksTaskIdCancelMutationKey() {
  return ['v2', '/v2/tasks/{taskId}/cancel', 'POST'] as const
}

export function getPostV2TasksTaskIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.tasks>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.tasks>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TasksTaskIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.tasks(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TasksTaskIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.tasks>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.tasks>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TasksTaskIdCancelMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2TasksTaskIdRetryMutationKey() {
  return ['v2', '/v2/tasks/{taskId}/retry', 'POST'] as const
}

export function getPostV2TasksTaskIdRetryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.tasks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['retry']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.tasks>['retry']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.tasks>['retry']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TasksTaskIdRetryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.tasks(params).retry.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TasksTaskIdRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['retry']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['retry']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.tasks>['retry']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.tasks>['retry']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TasksTaskIdRetryMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TasksTaskIdEventsQueryKey(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: Parameters<ReturnType<typeof client.v2.tasks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tasks/{taskId}/events', params, keyArgs] as const
}

export function getV2TasksTaskIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: Parameters<ReturnType<typeof client.v2.tasks>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TasksTaskIdEventsQueryKey>
  >({
    queryKey: getV2TasksTaskIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .tasks(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TasksTaskIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TasksTaskIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tasks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TasksTaskIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TasksTaskIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.tasks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TasksTaskIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tasks>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TasksTaskIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DryRunMutationKey() {
  return ['v2', '/v2/dry-run', 'POST'] as const
}

export function getPostV2DryRunMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['dry-run']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['dry-run']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['dry-run']['post']>[0]
      options?: Parameters<(typeof client.v2)['dry-run']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DryRunMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['dry-run'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DryRun<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['dry-run']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['dry-run']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['dry-run']['post']>[0]
          options?: Parameters<(typeof client.v2)['dry-run']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DryRunMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2AutocompleteProviderResourceMutationKey() {
  return ['v2', '/v2/autocomplete/{provider}/{resource}', 'POST'] as const
}

export function getPostV2AutocompleteProviderResourceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.autocomplete>[0],
  params2: Parameters<ReturnType<typeof client.v2.autocomplete>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AutocompleteProviderResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.autocomplete(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AutocompleteProviderResource<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.autocomplete>[0],
  params2: Parameters<ReturnType<typeof client.v2.autocomplete>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v2.autocomplete>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2AutocompleteProviderResourceMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TemplatingExtensionsQueryKey() {
  return ['v2', '/v2/templating-extensions'] as const
}

export function getV2TemplatingExtensionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['templating-extensions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TemplatingExtensionsQueryKey>
  >({
    queryKey: getV2TemplatingExtensionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['templating-extensions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2TemplatingExtensions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TemplatingExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['templating-extensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TemplatingExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2TemplatingExtensions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TemplatingExtensionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['templating-extensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TemplatingExtensionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
