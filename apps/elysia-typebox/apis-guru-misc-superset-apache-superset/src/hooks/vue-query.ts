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

export function getAnnotationLayerKey() {
  return ['annotation_layer'] as const
}

export function getAsyncEventKey() {
  return ['async_event'] as const
}

export function getCachekeyKey() {
  return ['cachekey'] as const
}

export function getChartKey() {
  return ['chart'] as const
}

export function getCssTemplateKey() {
  return ['css_template'] as const
}

export function getDashboardKey() {
  return ['dashboard'] as const
}

export function getDatabaseKey() {
  return ['database'] as const
}

export function getDatasetKey() {
  return ['dataset'] as const
}

export function getLogKey() {
  return ['log'] as const
}

export function getMenuKey() {
  return ['menu'] as const
}

export function getOpenapiKey() {
  return ['openapi'] as const
}

export function getQueryKey() {
  return ['query'] as const
}

export function getReportKey() {
  return ['report'] as const
}

export function getSavedQueryKey() {
  return ['saved_query'] as const
}

export function getSecurityKey() {
  return ['security'] as const
}

export function getAnnotationLayerIndexQueryKey(
  options?: Parameters<typeof client.annotation_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/', keyArgs] as const
}

export function getAnnotationLayerIndexQueryOptions(
  options?: Parameters<typeof client.annotation_layer.get>[0],
) {
  return {
    queryKey: getAnnotationLayerIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotation_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnnotationLayerIndex<
  TData = Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.annotation_layer.get>>, { error: null }>['data'],
          ReturnType<typeof getAnnotationLayerIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.annotation_layer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnnotationLayerIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotation_layer.get({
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

export function getPostAnnotationLayerIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/', 'POST'] as const
}

export function getPostAnnotationLayerIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.annotation_layer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.annotation_layer.post>[0]
      options?: Parameters<typeof client.annotation_layer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnnotationLayerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.annotation_layer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.annotation_layer.post>[0]
            options?: Parameters<typeof client.annotation_layer.post>[1]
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
  const mutationDefaults = getPostAnnotationLayerIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAnnotationLayerIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/', 'DELETE'] as const
}

export function getDeleteAnnotationLayerIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.annotation_layer.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.annotation_layer.delete>[0]
      options?: Parameters<typeof client.annotation_layer.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.annotation_layer.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.annotation_layer.delete>[0]
            options?: Parameters<typeof client.annotation_layer.delete>[1]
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
  const mutationDefaults = getDeleteAnnotationLayerIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAnnotationLayerInfoQueryKey(
  options?: Parameters<typeof client.annotation_layer._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/_info', keyArgs] as const
}

export function getAnnotationLayerInfoQueryOptions(
  options?: Parameters<typeof client.annotation_layer._info.get>[0],
) {
  return {
    queryKey: getAnnotationLayerInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotation_layer._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAnnotationLayerInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.annotation_layer._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.annotation_layer._info.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationLayerInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.annotation_layer._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAnnotationLayerInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotation_layer._info.get({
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

export function getAnnotationLayerRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer.related>[0]>,
  options?: Parameters<ReturnType<typeof client.annotation_layer.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'annotation_layer',
    '/annotation_layer/related/{column_name}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAnnotationLayerRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer.related>[0]>,
  options?: Parameters<ReturnType<typeof client.annotation_layer.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationLayerRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.annotation_layer
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnnotationLayerRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationLayerRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnnotationLayerRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.annotation_layer
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getAnnotationLayerPkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: Parameters<ReturnType<typeof client.annotation_layer>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['annotation_layer', '/annotation_layer/{pk}', toValue(params), keyArgs] as const
}

export function getAnnotationLayerPkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: Parameters<ReturnType<typeof client.annotation_layer>['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationLayerPkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .annotation_layer(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnnotationLayerPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationLayerPkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnnotationLayerPkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .annotation_layer(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAnnotationLayerPkMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}', 'PUT'] as const
}

export function getPutAnnotationLayerPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.annotation_layer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnnotationLayerPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.annotation_layer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.annotation_layer>['put']>[1]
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
  const mutationDefaults = getPutAnnotationLayerPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAnnotationLayerPkMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}', 'DELETE'] as const
}

export function getDeleteAnnotationLayerPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.annotation_layer(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.annotation_layer>['delete']>[1]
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
  const mutationDefaults = getDeleteAnnotationLayerPkMutationOptions<TError, TOnMutateResult>(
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

export function getAnnotationLayerPkAnnotationIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'annotation_layer',
    '/annotation_layer/{pk}/annotation/',
    toValue(params),
    keyArgs,
  ] as const
}

export function getAnnotationLayerPkAnnotationIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['get']>[0],
) {
  return {
    queryKey: computed(() => getAnnotationLayerPkAnnotationIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .annotation_layer(toValue(params))
        .annotation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnnotationLayerPkAnnotationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationLayerPkAnnotationIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getAnnotationLayerPkAnnotationIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .annotation_layer(toValue(params))
          .annotation.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostAnnotationLayerPkAnnotationIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}/annotation/', 'POST'] as const
}

export function getPostAnnotationLayerPkAnnotationIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['post']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAnnotationLayerPkAnnotationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .annotation_layer(toValue(params))
        .annotation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.annotation_layer>['annotation']['post']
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
  const mutationDefaults = getPostAnnotationLayerPkAnnotationIndexMutationOptions<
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

export function getDeleteAnnotationLayerPkAnnotationIndexMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}/annotation/', 'DELETE'] as const
}

export function getDeleteAnnotationLayerPkAnnotationIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerPkAnnotationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .annotation_layer(toValue(params))
        .annotation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.annotation_layer>['annotation']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.annotation_layer>['annotation']['delete']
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
  const mutationDefaults = getDeleteAnnotationLayerPkAnnotationIndexMutationOptions<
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

export function getAnnotationLayerPkAnnotationAnnotationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'annotation_layer',
    '/annotation_layer/{pk}/annotation/{annotation_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getAnnotationLayerPkAnnotationAnnotationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getAnnotationLayerPkAnnotationAnnotationIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .annotation_layer(toValue(params))
        .annotation(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useAnnotationLayerPkAnnotationAnnotationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getAnnotationLayerPkAnnotationAnnotationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getAnnotationLayerPkAnnotationAnnotationIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .annotation_layer(toValue(params))
          .annotation(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutAnnotationLayerPkAnnotationAnnotationIdMutationKey() {
  return ['annotation_layer', '/annotation_layer/{pk}/annotation/{annotation_id}', 'PUT'] as const
}

export function getPutAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutAnnotationLayerPkAnnotationAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .annotation_layer(toValue(params))
        .annotation(toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutAnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['put']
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
  const mutationDefaults = getPutAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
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

export function getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationKey() {
  return [
    'annotation_layer',
    '/annotation_layer/{pk}/annotation/{annotation_id}',
    'DELETE',
  ] as const
}

export function getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .annotation_layer(toValue(params))
        .annotation(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.annotation_layer>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.annotation_layer>['annotation']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.annotation_layer>['annotation']>['delete']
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
  const mutationDefaults = getDeleteAnnotationLayerPkAnnotationAnnotationIdMutationOptions<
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

export function getAsyncEventIndexQueryKey(options?: Parameters<typeof client.async_event.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['async_event', '/async_event/', keyArgs] as const
}

export function getAsyncEventIndexQueryOptions(
  options?: Parameters<typeof client.async_event.get>[0],
) {
  return {
    queryKey: getAsyncEventIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.async_event.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAsyncEventIndex<
  TData = Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.async_event.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.async_event.get>>, { error: null }>['data'],
          ReturnType<typeof getAsyncEventIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.async_event.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAsyncEventIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.async_event.get({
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

export function getPostCachekeyInvalidateMutationKey() {
  return ['cachekey', '/cachekey/invalidate', 'POST'] as const
}

export function getPostCachekeyInvalidateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cachekey.invalidate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cachekey.invalidate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cachekey.invalidate.post>[0]
      options?: Parameters<typeof client.cachekey.invalidate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCachekeyInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cachekey.invalidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCachekeyInvalidate<
  TError = Exclude<Awaited<ReturnType<typeof client.cachekey.invalidate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.cachekey.invalidate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.cachekey.invalidate.post>[0]
            options?: Parameters<typeof client.cachekey.invalidate.post>[1]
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
  const mutationDefaults = getPostCachekeyInvalidateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartIndexQueryKey(options?: Parameters<typeof client.chart.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/', keyArgs] as const
}

export function getChartIndexQueryOptions(options?: Parameters<typeof client.chart.get>[0]) {
  return {
    queryKey: getChartIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chart.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChartIndex<
  TData = Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chart.get>>, { error: null }>['data'],
          ReturnType<typeof getChartIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chart.get({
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

export function getPostChartIndexMutationKey() {
  return ['chart', '/chart/', 'POST'] as const
}

export function getPostChartIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chart.post>[0]
      options?: Parameters<typeof client.chart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChartIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chart.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chart.post>[0]
            options?: Parameters<typeof client.chart.post>[1]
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
  const mutationDefaults = getPostChartIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChartIndexMutationKey() {
  return ['chart', '/chart/', 'DELETE'] as const
}

export function getDeleteChartIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.chart.delete>[0]
      options?: Parameters<typeof client.chart.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChartIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chart.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.chart.delete>[0]
            options?: Parameters<typeof client.chart.delete>[1]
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
  const mutationDefaults = getDeleteChartIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartInfoQueryKey(options?: Parameters<typeof client.chart._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/_info', keyArgs] as const
}

export function getChartInfoQueryOptions(options?: Parameters<typeof client.chart._info.get>[0]) {
  return {
    queryKey: getChartInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chart._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChartInfo<
  TData = Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chart._info.get>>, { error: null }>['data'],
          ReturnType<typeof getChartInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chart._info.get({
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

export function getPostChartDataMutationKey() {
  return ['chart', '/chart/data', 'POST'] as const
}

export function getPostChartDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.data.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chart.data.post>[0]
      options?: Parameters<typeof client.chart.data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChartDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChartData<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chart.data.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chart.data.post>[0]
            options?: Parameters<typeof client.chart.data.post>[1]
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
  const mutationDefaults = getPostChartDataMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartDataCacheKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chart.data>[0]>,
) {
  return ['chart', '/chart/data/{cache_key}', toValue(params)] as const
}

export function getChartDataCacheKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chart.data>[0]>,
  options?: Parameters<ReturnType<typeof client.chart.data>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartDataCacheKeyQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chart
        .data(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartDataCacheKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart.data>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart.data>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartDataCacheKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartDataCacheKeyQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chart
          .data(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChartExportIndexQueryKey(
  options?: Parameters<typeof client.chart.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/export/', keyArgs] as const
}

export function getChartExportIndexQueryOptions(
  options?: Parameters<typeof client.chart.export.get>[0],
) {
  return {
    queryKey: getChartExportIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chart.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChartExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.chart.export.get>>, { error: null }>['data'],
          ReturnType<typeof getChartExportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartExportIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chart.export.get({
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

export function getChartFavoriteStatusIndexQueryKey(
  options?: Parameters<typeof client.chart.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/favorite_status/', keyArgs] as const
}

export function getChartFavoriteStatusIndexQueryOptions(
  options?: Parameters<typeof client.chart.favorite_status.get>[0],
) {
  return {
    queryKey: getChartFavoriteStatusIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chart.favorite_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useChartFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.chart.favorite_status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.chart.favorite_status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartFavoriteStatusIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.chart.favorite_status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getChartFavoriteStatusIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chart.favorite_status.get({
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

export function getPostChartImportIndexMutationKey() {
  return ['chart', '/chart/import/', 'POST'] as const
}

export function getPostChartImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.chart.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.chart.import.post>[0]
      options?: Parameters<typeof client.chart.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostChartImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostChartImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.chart.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.chart.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.chart.import.post>[0]
            options?: Parameters<typeof client.chart.import.post>[1]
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
  const mutationDefaults = getPostChartImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chart.related>[0]>,
  options?: Parameters<ReturnType<typeof client.chart.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/related/{column_name}', toValue(params), keyArgs] as const
}

export function getChartRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chart.related>[0]>,
  options?: Parameters<ReturnType<typeof client.chart.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.chart
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.chart
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChartPkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: Parameters<ReturnType<typeof client.chart>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/{pk}', toValue(params), keyArgs] as const
}

export function getChartPkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: Parameters<ReturnType<typeof client.chart>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartPkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .chart(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartPkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartPkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .chart(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutChartPkMutationKey() {
  return ['chart', '/chart/{pk}', 'PUT'] as const
}

export function getPutChartPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.chart>['put']>[0]
      options?: Parameters<ReturnType<typeof client.chart>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutChartPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutChartPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.chart>['put']>[0]
            options?: Parameters<ReturnType<typeof client.chart>['put']>[1]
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
  const mutationDefaults = getPutChartPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteChartPkMutationKey() {
  return ['chart', '/chart/{pk}', 'DELETE'] as const
}

export function getDeleteChartPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.chart>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.chart>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteChartPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.chart(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteChartPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.chart>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.chart>['delete']>[1]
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
  const mutationDefaults = getDeleteChartPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getChartPkCacheScreenshotIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: Parameters<ReturnType<typeof client.chart>['cache_screenshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/{pk}/cache_screenshot/', toValue(params), keyArgs] as const
}

export function getChartPkCacheScreenshotIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: Parameters<ReturnType<typeof client.chart>['cache_screenshot']['get']>[0],
) {
  return {
    queryKey: computed(() => getChartPkCacheScreenshotIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .chart(toValue(params))
        .cache_screenshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartPkCacheScreenshotIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['cache_screenshot']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartPkCacheScreenshotIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['cache_screenshot']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartPkCacheScreenshotIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .chart(toValue(params))
          .cache_screenshot.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChartPkDataIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: Parameters<ReturnType<typeof client.chart>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['chart', '/chart/{pk}/data/', toValue(params), keyArgs] as const
}

export function getChartPkDataIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: Parameters<ReturnType<typeof client.chart>['data']['get']>[0],
) {
  return {
    queryKey: computed(() => getChartPkDataIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .chart(toValue(params))
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartPkDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.chart>['data']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartPkDataIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.chart>['data']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartPkDataIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .chart(toValue(params))
          .data.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChartPkScreenshotDigestIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chart>['screenshot']>[0]>,
) {
  return ['chart', '/chart/{pk}/screenshot/{digest}/', toValue(params), toValue(params2)] as const
}

export function getChartPkScreenshotDigestIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chart>['screenshot']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartPkScreenshotDigestIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .chart(toValue(params))
        .screenshot(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartPkScreenshotDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chart>['screenshot']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartPkScreenshotDigestIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chart>['screenshot']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartPkScreenshotDigestIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .chart(toValue(params))
          .screenshot(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getChartPkThumbnailDigestIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chart>['thumbnail']>[0]>,
) {
  return ['chart', '/chart/{pk}/thumbnail/{digest}/', toValue(params), toValue(params2)] as const
}

export function getChartPkThumbnailDigestIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chart>['thumbnail']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>[0],
) {
  return {
    queryKey: computed(() => getChartPkThumbnailDigestIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .chart(toValue(params))
        .thumbnail(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useChartPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.chart>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.chart>['thumbnail']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getChartPkThumbnailDigestIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.chart>['thumbnail']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getChartPkThumbnailDigestIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .chart(toValue(params))
          .thumbnail(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCssTemplateIndexQueryKey(
  options?: Parameters<typeof client.css_template.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/', keyArgs] as const
}

export function getCssTemplateIndexQueryOptions(
  options?: Parameters<typeof client.css_template.get>[0],
) {
  return {
    queryKey: getCssTemplateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.css_template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCssTemplateIndex<
  TData = Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.css_template.get>>, { error: null }>['data'],
          ReturnType<typeof getCssTemplateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.css_template.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCssTemplateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.css_template.get({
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

export function getPostCssTemplateIndexMutationKey() {
  return ['css_template', '/css_template/', 'POST'] as const
}

export function getPostCssTemplateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.css_template.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.css_template.post>[0]
      options?: Parameters<typeof client.css_template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCssTemplateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.css_template.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.css_template.post>[0]
            options?: Parameters<typeof client.css_template.post>[1]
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
  const mutationDefaults = getPostCssTemplateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCssTemplateIndexMutationKey() {
  return ['css_template', '/css_template/', 'DELETE'] as const
}

export function getDeleteCssTemplateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.css_template.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.css_template.delete>[0]
      options?: Parameters<typeof client.css_template.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCssTemplateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.css_template.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.css_template.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.css_template.delete>[0]
            options?: Parameters<typeof client.css_template.delete>[1]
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
  const mutationDefaults = getDeleteCssTemplateIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCssTemplateInfoQueryKey(
  options?: Parameters<typeof client.css_template._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/_info', keyArgs] as const
}

export function getCssTemplateInfoQueryOptions(
  options?: Parameters<typeof client.css_template._info.get>[0],
) {
  return {
    queryKey: getCssTemplateInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.css_template._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCssTemplateInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.css_template._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.css_template._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.css_template._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.css_template._info.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCssTemplateInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.css_template._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCssTemplateInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.css_template._info.get({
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

export function getCssTemplateRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template.related>[0]>,
  options?: Parameters<ReturnType<typeof client.css_template.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/related/{column_name}', toValue(params), keyArgs] as const
}

export function getCssTemplateRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template.related>[0]>,
  options?: Parameters<ReturnType<typeof client.css_template.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getCssTemplateRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.css_template
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCssTemplateRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.css_template.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCssTemplateRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.css_template.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCssTemplateRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.css_template
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCssTemplatePkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template>[0]>,
  options?: Parameters<ReturnType<typeof client.css_template>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['css_template', '/css_template/{pk}', toValue(params), keyArgs] as const
}

export function getCssTemplatePkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template>[0]>,
  options?: Parameters<ReturnType<typeof client.css_template>['get']>[0],
) {
  return {
    queryKey: computed(() => getCssTemplatePkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .css_template(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCssTemplatePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.css_template>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCssTemplatePkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.css_template>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCssTemplatePkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .css_template(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutCssTemplatePkMutationKey() {
  return ['css_template', '/css_template/{pk}', 'PUT'] as const
}

export function getPutCssTemplatePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.css_template>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.css_template>['put']>[0]
      options?: Parameters<ReturnType<typeof client.css_template>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCssTemplatePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.css_template>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.css_template>['put']>[0]
            options?: Parameters<ReturnType<typeof client.css_template>['put']>[1]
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
  const mutationDefaults = getPutCssTemplatePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteCssTemplatePkMutationKey() {
  return ['css_template', '/css_template/{pk}', 'DELETE'] as const
}

export function getDeleteCssTemplatePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.css_template>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.css_template>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.css_template>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCssTemplatePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.css_template(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.css_template>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.css_template>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.css_template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.css_template>['delete']>[1]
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
  const mutationDefaults = getDeleteCssTemplatePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardIndexQueryKey(options?: Parameters<typeof client.dashboard.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/', keyArgs] as const
}

export function getDashboardIndexQueryOptions(
  options?: Parameters<typeof client.dashboard.get>[0],
) {
  return {
    queryKey: getDashboardIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dashboard.get>>, { error: null }>['data'],
          ReturnType<typeof getDashboardIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboard.get({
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

export function getPostDashboardIndexMutationKey() {
  return ['dashboard', '/dashboard/', 'POST'] as const
}

export function getPostDashboardIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboard.post>[0]
      options?: Parameters<typeof client.dashboard.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dashboard.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dashboard.post>[0]
            options?: Parameters<typeof client.dashboard.post>[1]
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
  const mutationDefaults = getPostDashboardIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDashboardIndexMutationKey() {
  return ['dashboard', '/dashboard/', 'DELETE'] as const
}

export function getDeleteDashboardIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.dashboard.delete>[0]
      options?: Parameters<typeof client.dashboard.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dashboard.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.dashboard.delete>[0]
            options?: Parameters<typeof client.dashboard.delete>[1]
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
  const mutationDefaults = getDeleteDashboardIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardInfoQueryKey(
  options?: Parameters<typeof client.dashboard._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/_info', keyArgs] as const
}

export function getDashboardInfoQueryOptions(
  options?: Parameters<typeof client.dashboard._info.get>[0],
) {
  return {
    queryKey: getDashboardInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboard._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardInfo<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dashboard._info.get>>, { error: null }>['data'],
          ReturnType<typeof getDashboardInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboard._info.get({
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

export function getDashboardExportIndexQueryKey(
  options?: Parameters<typeof client.dashboard.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/export/', keyArgs] as const
}

export function getDashboardExportIndexQueryOptions(
  options?: Parameters<typeof client.dashboard.export.get>[0],
) {
  return {
    queryKey: getDashboardExportIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboard.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dashboard.export.get>>, { error: null }>['data'],
          ReturnType<typeof getDashboardExportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardExportIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboard.export.get({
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

export function getDashboardFavoriteStatusIndexQueryKey(
  options?: Parameters<typeof client.dashboard.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/favorite_status/', keyArgs] as const
}

export function getDashboardFavoriteStatusIndexQueryOptions(
  options?: Parameters<typeof client.dashboard.favorite_status.get>[0],
) {
  return {
    queryKey: getDashboardFavoriteStatusIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboard.favorite_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.dashboard.favorite_status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardFavoriteStatusIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dashboard.favorite_status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDashboardFavoriteStatusIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboard.favorite_status.get({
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

export function getPostDashboardImportIndexMutationKey() {
  return ['dashboard', '/dashboard/import/', 'POST'] as const
}

export function getPostDashboardImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dashboard.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dashboard.import.post>[0]
      options?: Parameters<typeof client.dashboard.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDashboardImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDashboardImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dashboard.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.dashboard.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.dashboard.import.post>[0]
            options?: Parameters<typeof client.dashboard.import.post>[1]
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
  const mutationDefaults = getPostDashboardImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard.related>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboard.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dashboard', '/dashboard/related/{column_name}', toValue(params), keyArgs] as const
}

export function getDashboardRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard.related>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboard.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dashboard
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDashboardRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dashboard
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDashboardIdOrSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
) {
  return ['dashboard', '/dashboard/{id_or_slug}', toValue(params)] as const
}

export function getDashboardIdOrSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboard>['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardIdOrSlugQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboard(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardIdOrSlugQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDashboardIdOrSlugQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboard(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDashboardIdOrSlugChartsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
) {
  return ['dashboard', '/dashboard/{id_or_slug}/charts', toValue(params)] as const
}

export function getDashboardIdOrSlugChartsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboard>['charts']['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardIdOrSlugChartsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboard(toValue(params))
        .charts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardIdOrSlugCharts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['charts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardIdOrSlugChartsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['charts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDashboardIdOrSlugChartsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboard(toValue(params))
          .charts.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDashboardIdOrSlugDatasetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
) {
  return ['dashboard', '/dashboard/{id_or_slug}/datasets', toValue(params)] as const
}

export function getDashboardIdOrSlugDatasetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: Parameters<ReturnType<typeof client.dashboard>['datasets']['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardIdOrSlugDatasetsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboard(toValue(params))
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardIdOrSlugDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['datasets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardIdOrSlugDatasetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dashboard>['datasets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDashboardIdOrSlugDatasetsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboard(toValue(params))
          .datasets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDashboardPkMutationKey() {
  return ['dashboard', '/dashboard/{pk}', 'PUT'] as const
}

export function getPutDashboardPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dashboard>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dashboard>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDashboardPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDashboardPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.dashboard>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dashboard>['put']>[1]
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
  const mutationDefaults = getPutDashboardPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDashboardPkMutationKey() {
  return ['dashboard', '/dashboard/{pk}', 'DELETE'] as const
}

export function getDeleteDashboardPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dashboard>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dashboard>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDashboardPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dashboard(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDashboardPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dashboard>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.dashboard>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dashboard>['delete']>[1]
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
  const mutationDefaults = getDeleteDashboardPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDashboardPkThumbnailDigestIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboard>['thumbnail']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'dashboard',
    '/dashboard/{pk}/thumbnail/{digest}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDashboardPkThumbnailDigestIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboard>['thumbnail']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDashboardPkThumbnailDigestIndexQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dashboard(toValue(params))
        .thumbnail(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDashboardPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dashboard>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dashboard>['thumbnail']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDashboardPkThumbnailDigestIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.dashboard>['thumbnail']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDashboardPkThumbnailDigestIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dashboard(toValue(params))
          .thumbnail(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatabaseIndexQueryKey(options?: Parameters<typeof client.database.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/', keyArgs] as const
}

export function getDatabaseIndexQueryOptions(options?: Parameters<typeof client.database.get>[0]) {
  return {
    queryKey: getDatabaseIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.database.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatabaseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.database.get>>, { error: null }>['data'],
          ReturnType<typeof getDatabaseIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatabaseIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.database.get({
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

export function getPostDatabaseIndexMutationKey() {
  return ['database', '/database/', 'POST'] as const
}

export function getPostDatabaseIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.database.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.database.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.database.post>[0]
      options?: Parameters<typeof client.database.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.database.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.database.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.database.post>[0]
            options?: Parameters<typeof client.database.post>[1]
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
  const mutationDefaults = getPostDatabaseIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatabaseInfoQueryKey(options?: Parameters<typeof client.database._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/_info', keyArgs] as const
}

export function getDatabaseInfoQueryOptions(
  options?: Parameters<typeof client.database._info.get>[0],
) {
  return {
    queryKey: getDatabaseInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.database._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatabaseInfo<
  TData = Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.database._info.get>>, { error: null }>['data'],
          ReturnType<typeof getDatabaseInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatabaseInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.database._info.get({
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

export function getDatabaseAvailableIndexQueryKey() {
  return ['database', '/database/available/'] as const
}

export function getDatabaseAvailableIndexQueryOptions(
  options?: Parameters<typeof client.database.available.get>[0],
) {
  return {
    queryKey: getDatabaseAvailableIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.database.available.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatabaseAvailableIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.database.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.available.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.database.available.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.database.available.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabaseAvailableIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.available.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatabaseAvailableIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.database.available.get({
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

export function getDatabaseExportIndexQueryKey(
  options?: Parameters<typeof client.database.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/export/', keyArgs] as const
}

export function getDatabaseExportIndexQueryOptions(
  options?: Parameters<typeof client.database.export.get>[0],
) {
  return {
    queryKey: getDatabaseExportIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.database.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatabaseExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.database.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.database.export.get>>, { error: null }>['data'],
          ReturnType<typeof getDatabaseExportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.database.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatabaseExportIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.database.export.get({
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

export function getPostDatabaseImportIndexMutationKey() {
  return ['database', '/database/import/', 'POST'] as const
}

export function getPostDatabaseImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.database.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.database.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.database.import.post>[0]
      options?: Parameters<typeof client.database.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.database.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.database.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.database.import.post>[0]
            options?: Parameters<typeof client.database.import.post>[1]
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
  const mutationDefaults = getPostDatabaseImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatabaseTestConnectionMutationKey() {
  return ['database', '/database/test_connection', 'POST'] as const
}

export function getPostDatabaseTestConnectionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.database.test_connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.database.test_connection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.database.test_connection.post>[0]
      options?: Parameters<typeof client.database.test_connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseTestConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.test_connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseTestConnection<
  TError = Exclude<Awaited<ReturnType<typeof client.database.test_connection.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.database.test_connection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.database.test_connection.post>[0]
            options?: Parameters<typeof client.database.test_connection.post>[1]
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
  const mutationDefaults = getPostDatabaseTestConnectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDatabaseValidateParametersMutationKey() {
  return ['database', '/database/validate_parameters', 'POST'] as const
}

export function getPostDatabaseValidateParametersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.database.validate_parameters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.database.validate_parameters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.database.validate_parameters.post>[0]
      options?: Parameters<typeof client.database.validate_parameters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatabaseValidateParametersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database.validate_parameters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatabaseValidateParameters<
  TError = Exclude<
    Awaited<ReturnType<typeof client.database.validate_parameters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.database.validate_parameters.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.database.validate_parameters.post>[0]
            options?: Parameters<typeof client.database.validate_parameters.post>[1]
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
  const mutationDefaults = getPostDatabaseValidateParametersMutationOptions<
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

export function getDatabasePkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: Parameters<ReturnType<typeof client.database>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/{pk}', toValue(params), keyArgs] as const
}

export function getDatabasePkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: Parameters<ReturnType<typeof client.database>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatabasePkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .database(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasePkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatabasePkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .database(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDatabasePkMutationKey() {
  return ['database', '/database/{pk}', 'PUT'] as const
}

export function getPutDatabasePkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.database>['put']>[0]
      options?: Parameters<ReturnType<typeof client.database>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatabasePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatabasePk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.database>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.database>['put']>[0]
            options?: Parameters<ReturnType<typeof client.database>['put']>[1]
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
  const mutationDefaults = getPutDatabasePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatabasePkMutationKey() {
  return ['database', '/database/{pk}', 'DELETE'] as const
}

export function getDeleteDatabasePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.database>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.database>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatabasePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.database(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.database>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.database>['delete']>[1]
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
  const mutationDefaults = getDeleteDatabasePkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatabasePkFunctionNamesIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
) {
  return ['database', '/database/{pk}/function_names/', toValue(params)] as const
}

export function getDatabasePkFunctionNamesIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: Parameters<ReturnType<typeof client.database>['function_names']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatabasePkFunctionNamesIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .database(toValue(params))
        .function_names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasePkFunctionNamesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['function_names']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasePkFunctionNamesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['function_names']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatabasePkFunctionNamesIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .database(toValue(params))
          .function_names.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatabasePkRelatedObjectsIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
) {
  return ['database', '/database/{pk}/related_objects/', toValue(params)] as const
}

export function getDatabasePkRelatedObjectsIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: Parameters<ReturnType<typeof client.database>['related_objects']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatabasePkRelatedObjectsIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .database(toValue(params))
        .related_objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasePkRelatedObjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['related_objects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasePkRelatedObjectsIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['related_objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatabasePkRelatedObjectsIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .database(toValue(params))
          .related_objects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatabasePkSchemasIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: Parameters<ReturnType<typeof client.database>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['database', '/database/{pk}/schemas/', toValue(params), keyArgs] as const
}

export function getDatabasePkSchemasIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: Parameters<ReturnType<typeof client.database>['schemas']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatabasePkSchemasIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .database(toValue(params))
        .schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasePkSchemasIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.database>['schemas']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasePkSchemasIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.database>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatabasePkSchemasIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .database(toValue(params))
          .schemas.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatabasePkSelectStarTableNameIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['select_star']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'database',
    '/database/{pk}/select_star/{table_name}/',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getDatabasePkSelectStarTableNameIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['select_star']>[0]>,
  options: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasePkSelectStarTableNameIndexQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .database(toValue(params))
        .select_star(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasePkSelectStarTableNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['select_star']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasePkSelectStarTableNameIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasePkSelectStarTableNameIndexQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .database(toValue(params))
          .select_star(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['select_star']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>>[0]
  >,
) {
  return [
    'database',
    '/database/{pk}/select_star/{table_name}/{schema_name}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDatabasePkSelectStarTableNameSchemaNameIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['select_star']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .database(toValue(params))
        .select_star(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasePkSelectStarTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['select_star']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.database>['select_star']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.database>['select_star']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasePkSelectStarTableNameSchemaNameIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .database(toValue(params))
          .select_star(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatabasePkTableTableNameSchemaNameIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['table']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.database>['table']>>[0]>,
) {
  return [
    'database',
    '/database/{pk}/table/{table_name}/{schema_name}/',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getDatabasePkTableTableNameSchemaNameIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['table']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.database>['table']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDatabasePkTableTableNameSchemaNameIndexQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .database(toValue(params))
        .table(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatabasePkTableTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.database>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.database>['table']>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.database>['table']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDatabasePkTableTableNameSchemaNameIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.database>['table']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getDatabasePkTableTableNameSchemaNameIndexQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .database(toValue(params))
          .table(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatasetIndexQueryKey(options?: Parameters<typeof client.dataset.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/', keyArgs] as const
}

export function getDatasetIndexQueryOptions(options?: Parameters<typeof client.dataset.get>[0]) {
  return {
    queryKey: getDatasetIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dataset.get>>, { error: null }>['data'],
          ReturnType<typeof getDatasetIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatasetIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dataset.get({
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

export function getPostDatasetIndexMutationKey() {
  return ['dataset', '/dataset/', 'POST'] as const
}

export function getPostDatasetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dataset.post>[0]
      options?: Parameters<typeof client.dataset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dataset.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dataset.post>[0]
            options?: Parameters<typeof client.dataset.post>[1]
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
  const mutationDefaults = getPostDatasetIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasetIndexMutationKey() {
  return ['dataset', '/dataset/', 'DELETE'] as const
}

export function getDeleteDatasetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.dataset.delete>[0]
      options?: Parameters<typeof client.dataset.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dataset.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.dataset.delete>[0]
            options?: Parameters<typeof client.dataset.delete>[1]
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
  const mutationDefaults = getDeleteDatasetIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetInfoQueryKey(options?: Parameters<typeof client.dataset._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/_info', keyArgs] as const
}

export function getDatasetInfoQueryOptions(
  options?: Parameters<typeof client.dataset._info.get>[0],
) {
  return {
    queryKey: getDatasetInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dataset._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetInfo<
  TData = Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dataset._info.get>>, { error: null }>['data'],
          ReturnType<typeof getDatasetInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatasetInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dataset._info.get({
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

export function getDatasetDistinctColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset.distinct>[0]>,
  options?: Parameters<ReturnType<typeof client.dataset.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/distinct/{column_name}', toValue(params), keyArgs] as const
}

export function getDatasetDistinctColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset.distinct>[0]>,
  options?: Parameters<ReturnType<typeof client.dataset.distinct>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatasetDistinctColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dataset
        .distinct(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset.distinct>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset.distinct>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatasetDistinctColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatasetDistinctColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dataset
          .distinct(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatasetExportIndexQueryKey(
  options?: Parameters<typeof client.dataset.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/export/', keyArgs] as const
}

export function getDatasetExportIndexQueryOptions(
  options?: Parameters<typeof client.dataset.export.get>[0],
) {
  return {
    queryKey: getDatasetExportIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dataset.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetExportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.dataset.export.get>>, { error: null }>['data'],
          ReturnType<typeof getDatasetExportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.dataset.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDatasetExportIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dataset.export.get({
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

export function getPostDatasetImportIndexMutationKey() {
  return ['dataset', '/dataset/import/', 'POST'] as const
}

export function getPostDatasetImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.dataset.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.dataset.import.post>[0]
      options?: Parameters<typeof client.dataset.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dataset.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.dataset.import.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.dataset.import.post>[0]
            options?: Parameters<typeof client.dataset.import.post>[1]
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
  const mutationDefaults = getPostDatasetImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset.related>[0]>,
  options?: Parameters<ReturnType<typeof client.dataset.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/related/{column_name}', toValue(params), keyArgs] as const
}

export function getDatasetRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset.related>[0]>,
  options?: Parameters<ReturnType<typeof client.dataset.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatasetRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.dataset
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatasetRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatasetRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.dataset
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDatasetPkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: Parameters<ReturnType<typeof client.dataset>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dataset', '/dataset/{pk}', toValue(params), keyArgs] as const
}

export function getDatasetPkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: Parameters<ReturnType<typeof client.dataset>['get']>[0],
) {
  return {
    queryKey: computed(() => getDatasetPkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dataset(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatasetPkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatasetPkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dataset(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutDatasetPkMutationKey() {
  return ['dataset', '/dataset/{pk}', 'PUT'] as const
}

export function getPutDatasetPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.dataset>['put']>[0]
      options?: Parameters<ReturnType<typeof client.dataset>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasetPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasetPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.dataset>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dataset>['put']>[1]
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
  const mutationDefaults = getPutDatasetPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasetPkMutationKey() {
  return ['dataset', '/dataset/{pk}', 'DELETE'] as const
}

export function getDeleteDatasetPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dataset>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.dataset>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.dataset>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dataset>['delete']>[1]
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
  const mutationDefaults = getDeleteDatasetPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasetPkColumnColumnIdMutationKey() {
  return ['dataset', '/dataset/{pk}/column/{column_id}', 'DELETE'] as const
}

export function getDeleteDatasetPkColumnColumnIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dataset>['column']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetPkColumnColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dataset(toValue(params))
        .column(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetPkColumnColumnId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dataset>['column']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['column']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dataset>['column']>['delete']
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
  const mutationDefaults = getDeleteDatasetPkColumnColumnIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getDeleteDatasetPkMetricMetricIdMutationKey() {
  return ['dataset', '/dataset/{pk}/metric/{metric_id}', 'DELETE'] as const
}

export function getDeleteDatasetPkMetricMetricIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dataset>['metric']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetPkMetricMetricIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .dataset(toValue(params))
        .metric(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetPkMetricMetricId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.dataset>['metric']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.dataset>['metric']>['delete']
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
  const mutationDefaults = getDeleteDatasetPkMetricMetricIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getPutDatasetPkRefreshMutationKey() {
  return ['dataset', '/dataset/{pk}/refresh', 'PUT'] as const
}

export function getPutDatasetPkRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[0]
      options?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasetPkRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.dataset(toValue(params)).refresh.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasetPkRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset>['refresh']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[0]
            options?: Parameters<ReturnType<typeof client.dataset>['refresh']['put']>[1]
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
  const mutationDefaults = getPutDatasetPkRefreshMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetPkRelatedObjectsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
) {
  return ['dataset', '/dataset/{pk}/related_objects', toValue(params)] as const
}

export function getDatasetPkRelatedObjectsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: Parameters<ReturnType<typeof client.dataset>['related_objects']['get']>[0],
) {
  return {
    queryKey: computed(() => getDatasetPkRelatedObjectsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .dataset(toValue(params))
        .related_objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDatasetPkRelatedObjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.dataset>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.dataset>['related_objects']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDatasetPkRelatedObjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.dataset>['related_objects']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDatasetPkRelatedObjectsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .dataset(toValue(params))
          .related_objects.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLogIndexQueryKey(options?: Parameters<typeof client.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['log', '/log/', keyArgs] as const
}

export function getLogIndexQueryOptions(options?: Parameters<typeof client.log.get>[0]) {
  return {
    queryKey: getLogIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLogIndex<
  TData = Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.log.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.log.get>>, { error: null }>['data'],
          ReturnType<typeof getLogIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.log.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLogIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.log.get({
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

export function getPostLogIndexMutationKey() {
  return ['log', '/log/', 'POST'] as const
}

export function getPostLogIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.log.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.log.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.log.post>[0]
      options?: Parameters<typeof client.log.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLogIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.log.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.log.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.log.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.log.post>[0]
            options?: Parameters<typeof client.log.post>[1]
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
  const mutationDefaults = getPostLogIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLogPkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.log>[0]>,
  options?: Parameters<ReturnType<typeof client.log>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['log', '/log/{pk}', toValue(params), keyArgs] as const
}

export function getLogPkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.log>[0]>,
  options?: Parameters<ReturnType<typeof client.log>['get']>[0],
) {
  return {
    queryKey: computed(() => getLogPkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .log(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useLogPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.log>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.log>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.log>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.log>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getLogPkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.log>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getLogPkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .log(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMenuIndexQueryKey() {
  return ['menu', '/menu/'] as const
}

export function getMenuIndexQueryOptions(options?: Parameters<typeof client.menu.get>[0]) {
  return {
    queryKey: getMenuIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.menu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMenuIndex<
  TData = Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.menu.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.menu.get>>, { error: null }>['data'],
          ReturnType<typeof getMenuIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.menu.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMenuIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.menu.get({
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

export function getOpenapiVersionOpenapiQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.openapi>[0]>,
) {
  return ['openapi', '/openapi/{version}/_openapi', toValue(params)] as const
}

export function getOpenapiVersionOpenapiQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.openapi>[0]>,
  options?: Parameters<ReturnType<typeof client.openapi>['_openapi']['get']>[0],
) {
  return {
    queryKey: computed(() => getOpenapiVersionOpenapiQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .openapi(toValue(params))
        ._openapi.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOpenapiVersionOpenapi<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.openapi>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.openapi>['_openapi']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOpenapiVersionOpenapiQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.openapi>['_openapi']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOpenapiVersionOpenapiQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .openapi(toValue(params))
          ._openapi.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueryIndexQueryKey(options?: Parameters<typeof client.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/', keyArgs] as const
}

export function getQueryIndexQueryOptions(options?: Parameters<typeof client.query.get>[0]) {
  return {
    queryKey: getQueryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useQueryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.query.get>>, { error: null }>['data'],
          ReturnType<typeof getQueryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getQueryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query.get({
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

export function getQueryDistinctColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.query.distinct>[0]>,
  options?: Parameters<ReturnType<typeof client.query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/distinct/{column_name}', toValue(params), keyArgs] as const
}

export function getQueryDistinctColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.query.distinct>[0]>,
  options?: Parameters<ReturnType<typeof client.query.distinct>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueryDistinctColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query
        .distinct(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.query.distinct>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query.distinct>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryDistinctColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueryDistinctColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query
          .distinct(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueryRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.query.related>[0]>,
  options?: Parameters<ReturnType<typeof client.query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/related/{column_name}', toValue(params), keyArgs] as const
}

export function getQueryRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.query.related>[0]>,
  options?: Parameters<ReturnType<typeof client.query.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueryRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.query
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.query.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueryRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.query
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getQueryPkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.query>[0]>,
  options?: Parameters<ReturnType<typeof client.query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['query', '/query/{pk}', toValue(params), keyArgs] as const
}

export function getQueryPkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.query>[0]>,
  options?: Parameters<ReturnType<typeof client.query>['get']>[0],
) {
  return {
    queryKey: computed(() => getQueryPkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .query(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useQueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.query>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.query>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.query>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getQueryPkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getQueryPkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .query(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportIndexQueryKey(options?: Parameters<typeof client.report.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/', keyArgs] as const
}

export function getReportIndexQueryOptions(options?: Parameters<typeof client.report.get>[0]) {
  return {
    queryKey: getReportIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.report.get>>, { error: null }>['data'],
          ReturnType<typeof getReportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report.get({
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

export function getPostReportIndexMutationKey() {
  return ['report', '/report/', 'POST'] as const
}

export function getPostReportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.report.post>[0]
      options?: Parameters<typeof client.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.report.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.report.post>[0]
            options?: Parameters<typeof client.report.post>[1]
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
  const mutationDefaults = getPostReportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteReportIndexMutationKey() {
  return ['report', '/report/', 'DELETE'] as const
}

export function getDeleteReportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.report.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.report.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.report.delete>[0]
      options?: Parameters<typeof client.report.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.report.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.report.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.report.delete>[0]
            options?: Parameters<typeof client.report.delete>[1]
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
  const mutationDefaults = getDeleteReportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportInfoQueryKey(options?: Parameters<typeof client.report._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/_info', keyArgs] as const
}

export function getReportInfoQueryOptions(options?: Parameters<typeof client.report._info.get>[0]) {
  return {
    queryKey: getReportInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReportInfo<
  TData = Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.report._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.report._info.get>>, { error: null }>['data'],
          ReturnType<typeof getReportInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.report._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReportInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report._info.get({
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

export function getReportRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report.related>[0]>,
  options?: Parameters<ReturnType<typeof client.report.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/related/{column_name}', toValue(params), keyArgs] as const
}

export function getReportRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report.related>[0]>,
  options?: Parameters<ReturnType<typeof client.report.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.report
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.report
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportPkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: Parameters<ReturnType<typeof client.report>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/{pk}', toValue(params), keyArgs] as const
}

export function getReportPkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: Parameters<ReturnType<typeof client.report>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportPkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .report(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportPkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportPkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .report(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutReportPkMutationKey() {
  return ['report', '/report/{pk}', 'PUT'] as const
}

export function getPutReportPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.report>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.report>['put']>[0]
      options?: Parameters<ReturnType<typeof client.report>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutReportPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutReportPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.report>['put']>[0]
            options?: Parameters<ReturnType<typeof client.report>['put']>[1]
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
  const mutationDefaults = getPutReportPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteReportPkMutationKey() {
  return ['report', '/report/{pk}', 'DELETE'] as const
}

export function getDeleteReportPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.report>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.report>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteReportPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.report(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteReportPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.report>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.report>['delete']>[1]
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
  const mutationDefaults = getDeleteReportPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReportPkLogIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: Parameters<ReturnType<typeof client.report>['log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['report', '/report/{pk}/log/', toValue(params), keyArgs] as const
}

export function getReportPkLogIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: Parameters<ReturnType<typeof client.report>['log']['get']>[0],
) {
  return {
    queryKey: computed(() => getReportPkLogIndexQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .report(toValue(params))
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportPkLogIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.report>['log']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportPkLogIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.report>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportPkLogIndexQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .report(toValue(params))
          .log.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReportPkLogLogIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.report>['log']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.report>['log']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'report',
    '/report/{pk}/log/{log_id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getReportPkLogLogIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.report>['log']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.report>['log']>['get']>[0],
) {
  return {
    queryKey: computed(() => getReportPkLogLogIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .report(toValue(params))
        .log(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReportPkLogLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.report>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.report>['log']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.report>['log']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReportPkLogLogIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.report>['log']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReportPkLogLogIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .report(toValue(params))
          .log(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSavedQueryIndexQueryKey(options?: Parameters<typeof client.saved_query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/', keyArgs] as const
}

export function getSavedQueryIndexQueryOptions(
  options?: Parameters<typeof client.saved_query.get>[0],
) {
  return {
    queryKey: getSavedQueryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saved_query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSavedQueryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.saved_query.get>>, { error: null }>['data'],
          ReturnType<typeof getSavedQueryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSavedQueryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saved_query.get({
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

export function getPostSavedQueryIndexMutationKey() {
  return ['saved_query', '/saved_query/', 'POST'] as const
}

export function getPostSavedQueryIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.saved_query.post>[0]
      options?: Parameters<typeof client.saved_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSavedQueryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.saved_query.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.saved_query.post>[0]
            options?: Parameters<typeof client.saved_query.post>[1]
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
  const mutationDefaults = getPostSavedQueryIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSavedQueryIndexMutationKey() {
  return ['saved_query', '/saved_query/', 'DELETE'] as const
}

export function getDeleteSavedQueryIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.saved_query.delete>[0]
      options?: Parameters<typeof client.saved_query.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSavedQueryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.saved_query.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.saved_query.delete>[0]
            options?: Parameters<typeof client.saved_query.delete>[1]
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
  const mutationDefaults = getDeleteSavedQueryIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSavedQueryInfoQueryKey(
  options?: Parameters<typeof client.saved_query._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/_info', keyArgs] as const
}

export function getSavedQueryInfoQueryOptions(
  options?: Parameters<typeof client.saved_query._info.get>[0],
) {
  return {
    queryKey: getSavedQueryInfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saved_query._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSavedQueryInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query._info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.saved_query._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.saved_query._info.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSavedQueryInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query._info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSavedQueryInfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saved_query._info.get({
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

export function getSavedQueryDistinctColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query.distinct>[0]>,
  options?: Parameters<ReturnType<typeof client.saved_query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/distinct/{column_name}', toValue(params), keyArgs] as const
}

export function getSavedQueryDistinctColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query.distinct>[0]>,
  options?: Parameters<ReturnType<typeof client.saved_query.distinct>['get']>[0],
) {
  return {
    queryKey: computed(() => getSavedQueryDistinctColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saved_query
        .distinct(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSavedQueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query.distinct>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query.distinct>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSavedQueryDistinctColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query.distinct>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSavedQueryDistinctColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saved_query
          .distinct(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSavedQueryExportIndexQueryKey(
  options?: Parameters<typeof client.saved_query.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/export/', keyArgs] as const
}

export function getSavedQueryExportIndexQueryOptions(
  options?: Parameters<typeof client.saved_query.export.get>[0],
) {
  return {
    queryKey: getSavedQueryExportIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saved_query.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSavedQueryExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.saved_query.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.export.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.saved_query.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.saved_query.export.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSavedQueryExportIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.saved_query.export.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSavedQueryExportIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saved_query.export.get({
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

export function getPostSavedQueryImportIndexMutationKey() {
  return ['saved_query', '/saved_query/import/', 'POST'] as const
}

export function getPostSavedQueryImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.saved_query.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.saved_query.import.post>[0]
      options?: Parameters<typeof client.saved_query.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSavedQueryImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSavedQueryImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.saved_query.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.saved_query.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.saved_query.import.post>[0]
            options?: Parameters<typeof client.saved_query.import.post>[1]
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
  const mutationDefaults = getPostSavedQueryImportIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSavedQueryRelatedColumnNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query.related>[0]>,
  options?: Parameters<ReturnType<typeof client.saved_query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/related/{column_name}', toValue(params), keyArgs] as const
}

export function getSavedQueryRelatedColumnNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query.related>[0]>,
  options?: Parameters<ReturnType<typeof client.saved_query.related>['get']>[0],
) {
  return {
    queryKey: computed(() => getSavedQueryRelatedColumnNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.saved_query
        .related(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSavedQueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query.related>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query.related>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSavedQueryRelatedColumnNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query.related>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSavedQueryRelatedColumnNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.saved_query
          .related(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getSavedQueryPkQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query>[0]>,
  options?: Parameters<ReturnType<typeof client.saved_query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['saved_query', '/saved_query/{pk}', toValue(params), keyArgs] as const
}

export function getSavedQueryPkQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query>[0]>,
  options?: Parameters<ReturnType<typeof client.saved_query>['get']>[0],
) {
  return {
    queryKey: computed(() => getSavedQueryPkQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .saved_query(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSavedQueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSavedQueryPkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.saved_query>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSavedQueryPkQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .saved_query(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutSavedQueryPkMutationKey() {
  return ['saved_query', '/saved_query/{pk}', 'PUT'] as const
}

export function getPutSavedQueryPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.saved_query>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.saved_query>['put']>[0]
      options?: Parameters<ReturnType<typeof client.saved_query>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSavedQueryPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.saved_query>['put']>[0]
            options?: Parameters<ReturnType<typeof client.saved_query>['put']>[1]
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
  const mutationDefaults = getPutSavedQueryPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteSavedQueryPkMutationKey() {
  return ['saved_query', '/saved_query/{pk}', 'DELETE'] as const
}

export function getDeleteSavedQueryPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.saved_query>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.saved_query>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.saved_query>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSavedQueryPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.saved_query(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.saved_query>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.saved_query>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.saved_query>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.saved_query>['delete']>[1]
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
  const mutationDefaults = getDeleteSavedQueryPkMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSecurityCsrfTokenIndexQueryKey() {
  return ['security', '/security/csrf_token/'] as const
}

export function getSecurityCsrfTokenIndexQueryOptions(
  options?: Parameters<typeof client.security.csrf_token.get>[0],
) {
  return {
    queryKey: getSecurityCsrfTokenIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.security.csrf_token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSecurityCsrfTokenIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.security.csrf_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.security.csrf_token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.security.csrf_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.security.csrf_token.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSecurityCsrfTokenIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.security.csrf_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSecurityCsrfTokenIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.security.csrf_token.get({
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

export function getPostSecurityLoginMutationKey() {
  return ['security', '/security/login', 'POST'] as const
}

export function getPostSecurityLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.security.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.security.login.post>[0]
      options?: Parameters<typeof client.security.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.security.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.security.login.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.security.login.post>[0]
            options?: Parameters<typeof client.security.login.post>[1]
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
  const mutationDefaults = getPostSecurityLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSecurityRefreshMutationKey() {
  return ['security', '/security/refresh', 'POST'] as const
}

export function getPostSecurityRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.security.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.security.refresh.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.security.refresh.post>[0]
      options?: Parameters<typeof client.security.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSecurityRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.security.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSecurityRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.security.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.security.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.security.refresh.post>[0]
            options?: Parameters<typeof client.security.refresh.post>[1]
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
  const mutationDefaults = getPostSecurityRefreshMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
