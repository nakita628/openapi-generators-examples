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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2TemplatesNamespaceKindNameParameterSchemaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.templates>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v2.templates>>>[0]>,
) {
  return [
    'v2',
    '/v2/templates/{namespace}/{kind}/{name}/parameter-schema',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getV2TemplatesNamespaceKindNameParameterSchemaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.templates>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v2.templates>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.templates>>>['parameter-schema']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2TemplatesNamespaceKindNameParameterSchemaQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .templates(toValue(params))(toValue(params2))(toValue(params3))
        ['parameter-schema'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.templates>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.templates>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.v2.templates>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getV2TemplatesNamespaceKindNameParameterSchemaQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2TemplatesNamespaceKindNameParameterSchemaQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .templates(toValue(params))(toValue(params2))(toValue(params3))
          ['parameter-schema'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ActionsQueryKey() {
  return ['v2', '/v2/actions'] as const
}

export function getV2ActionsQueryOptions(options?: Parameters<typeof client.v2.actions.get>[0]) {
  return {
    queryKey: getV2ActionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.actions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Actions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.actions.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ActionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.actions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ActionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.actions.get({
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

export function getV2TasksQueryKey(options?: Parameters<typeof client.v2.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tasks', keyArgs] as const
}

export function getV2TasksQueryOptions(options?: Parameters<typeof client.v2.tasks.get>[0]) {
  return {
    queryKey: getV2TasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Tasks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.tasks.get({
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.tasks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.tasks.post>[0]
            options?: Parameters<typeof client.v2.tasks.post>[1]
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

export function getV2TasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
) {
  return ['v2', '/v2/tasks/{taskId}', toValue(params)] as const
}

export function getV2TasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TasksTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TasksTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>) {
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
      const { data, error } = await client.v2.tasks(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>) {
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
      const { data, error } = await client.v2.tasks(toValue(params)).retry.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.tasks>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/tasks/{taskId}/events', toValue(params), keyArgs] as const
}

export function getV2TasksTaskIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.tasks>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TasksTaskIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .tasks(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.tasks>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TasksTaskIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2TasksTaskIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .tasks(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.autocomplete>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.autocomplete>>[0]>,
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
      const { data, error } = await client.v2
        .autocomplete(toValue(params))(toValue(params2))
        .post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.autocomplete>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.autocomplete>>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2TemplatingExtensionsQueryOptions(
  options?: Parameters<(typeof client.v2)['templating-extensions']['get']>[0],
) {
  return {
    queryKey: getV2TemplatingExtensionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['templating-extensions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['templating-extensions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TemplatingExtensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['templating-extensions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TemplatingExtensionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['templating-extensions'].get({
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
