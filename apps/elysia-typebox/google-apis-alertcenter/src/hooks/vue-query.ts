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

export function getV1beta1Key() {
  return ['v1beta1'] as const
}

export function getV1beta1AlertsQueryKey(
  options?: Parameters<typeof client.v1beta1.alerts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts', keyArgs] as const
}

export function getV1beta1AlertsQueryOptions(
  options?: Parameters<typeof client.v1beta1.alerts.get>[0],
) {
  return {
    queryKey: getV1beta1AlertsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.alerts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1Alerts<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1beta1.alerts.get>>, { error: null }>['data'],
          ReturnType<typeof getV1beta1AlertsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.alerts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1AlertsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.alerts.get({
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

export function getV1beta1AlertsAlertIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}', toValue(params), keyArgs] as const
}

export function getV1beta1AlertsAlertIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1AlertsAlertIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .alerts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1AlertsAlertId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1AlertsAlertIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1AlertsAlertIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .alerts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1beta1AlertsAlertIdMutationKey() {
  return ['v1beta1', '/v1beta1/alerts/{alertId}', 'DELETE'] as const
}

export function getDeleteV1beta1AlertsAlertIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1beta1AlertsAlertIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.alerts(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1beta1AlertsAlertId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['delete']>[1]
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
  const mutationDefaults = getDeleteV1beta1AlertsAlertIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1beta1AlertsAlertIdFeedbackQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}/feedback', toValue(params), keyArgs] as const
}

export function getV1beta1AlertsAlertIdFeedbackQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1AlertsAlertIdFeedbackQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .alerts(toValue(params))
        .feedback.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1AlertsAlertIdFeedback<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1AlertsAlertIdFeedbackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1AlertsAlertIdFeedbackQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .alerts(toValue(params))
          .feedback.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1beta1AlertsAlertIdFeedbackMutationKey() {
  return ['v1beta1', '/v1beta1/alerts/{alertId}/feedback', 'POST'] as const
}

export function getPostV1beta1AlertsAlertIdFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1AlertsAlertIdFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1
        .alerts(toValue(params))
        .feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1AlertsAlertIdFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['feedback']['post']>[1]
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
  const mutationDefaults = getPostV1beta1AlertsAlertIdFeedbackMutationOptions<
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

export function getV1beta1AlertsAlertIdMetadataQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/alerts/{alertId}/metadata', toValue(params), keyArgs] as const
}

export function getV1beta1AlertsAlertIdMetadataQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1beta1AlertsAlertIdMetadataQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1
        .alerts(toValue(params))
        .metadata.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1AlertsAlertIdMetadata<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1beta1.alerts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1beta1AlertsAlertIdMetadataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1beta1.alerts>['metadata']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1beta1AlertsAlertIdMetadataQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1
          .alerts(toValue(params))
          .metadata.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1beta1AlertsBatchDeleteMutationKey() {
  return ['v1beta1', '/v1beta1/alerts:batchDelete', 'POST'] as const
}

export function getPostV1beta1AlertsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1AlertsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['alerts:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1AlertsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchDelete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['alerts:batchDelete']['post']>[1]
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
  const mutationDefaults = getPostV1beta1AlertsBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1beta1AlertsBatchUndeleteMutationKey() {
  return ['v1beta1', '/v1beta1/alerts:batchUndelete', 'POST'] as const
}

export function getPostV1beta1AlertsBatchUndeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[0]
      options?: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1beta1AlertsBatchUndeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1['alerts:batchUndelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1beta1AlertsBatchUndelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1beta1)['alerts:batchUndelete']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[0]
            options?: Parameters<(typeof client.v1beta1)['alerts:batchUndelete']['post']>[1]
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
  const mutationDefaults = getPostV1beta1AlertsBatchUndeleteMutationOptions<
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

export function getV1beta1SettingsQueryKey(
  options?: Parameters<typeof client.v1beta1.settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1beta1', '/v1beta1/settings', keyArgs] as const
}

export function getV1beta1SettingsQueryOptions(
  options?: Parameters<typeof client.v1beta1.settings.get>[0],
) {
  return {
    queryKey: getV1beta1SettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1beta1.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1beta1Settings<
  TData = Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1beta1.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getV1beta1SettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1beta1.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1beta1SettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1beta1.settings.get({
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

export function getPatchV1beta1SettingsMutationKey() {
  return ['v1beta1', '/v1beta1/settings', 'PATCH'] as const
}

export function getPatchV1beta1SettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1beta1.settings.patch>[0]
      options?: Parameters<typeof client.v1beta1.settings.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1beta1SettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1beta1.settings.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1beta1Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1beta1.settings.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1beta1.settings.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1beta1.settings.patch>[0]
            options?: Parameters<typeof client.v1beta1.settings.patch>[1]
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
  const mutationDefaults = getPatchV1beta1SettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
