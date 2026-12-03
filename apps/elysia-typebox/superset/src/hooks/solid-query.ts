import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1AdvancedDataTypeConvertQueryKey(
  options?: Parameters<typeof client.api.v1.advanced_data_type.convert.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/advanced_data_type/convert', keyArgs] as const
}

export function getApiV1AdvancedDataTypeConvertQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.advanced_data_type.convert.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AdvancedDataTypeConvertQueryKey>
  >({
    queryKey: getApiV1AdvancedDataTypeConvertQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.advanced_data_type.convert.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AdvancedDataTypeConvert<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AdvancedDataTypeConvertQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.advanced_data_type.convert.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1AdvancedDataTypeConvertQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1AdvancedDataTypeTypesQueryKey() {
  return ['api', '/api/v1/advanced_data_type/types'] as const
}

export function getApiV1AdvancedDataTypeTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.advanced_data_type.types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AdvancedDataTypeTypesQueryKey>
  >({
    queryKey: getApiV1AdvancedDataTypeTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.advanced_data_type.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AdvancedDataTypeTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AdvancedDataTypeTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.advanced_data_type.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AdvancedDataTypeTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1AnnotationLayerIndexQueryKey(
  options?: Parameters<typeof client.api.v1.annotation_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/', keyArgs] as const
}

export function getApiV1AnnotationLayerIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.annotation_layer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnotationLayerIndexQueryKey>
  >({
    queryKey: getApiV1AnnotationLayerIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.annotation_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AnnotationLayerIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AnnotationLayerIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.annotation_layer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AnnotationLayerIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1AnnotationLayerIndexMutationKey() {
  return ['api', '/api/v1/annotation_layer/', 'POST'] as const
}

export function getPostApiV1AnnotationLayerIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.annotation_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.annotation_layer.post>[0]
      options?: Parameters<typeof client.api.v1.annotation_layer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AnnotationLayerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.annotation_layer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1AnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.annotation_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.annotation_layer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.annotation_layer.post>[0]
            options?: Parameters<typeof client.api.v1.annotation_layer.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1AnnotationLayerIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1AnnotationLayerIndexMutationKey() {
  return ['api', '/api/v1/annotation_layer/', 'DELETE'] as const
}

export function getDeleteApiV1AnnotationLayerIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.annotation_layer.delete>[0]
      options?: Parameters<typeof client.api.v1.annotation_layer.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AnnotationLayerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.annotation_layer.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1AnnotationLayerIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.annotation_layer.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.annotation_layer.delete>[0]
            options?: Parameters<typeof client.api.v1.annotation_layer.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1AnnotationLayerIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AnnotationLayerInfoQueryKey(
  options?: Parameters<typeof client.api.v1.annotation_layer._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/_info', keyArgs] as const
}

export function getApiV1AnnotationLayerInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.annotation_layer._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnotationLayerInfoQueryKey>
  >({
    queryKey: getApiV1AnnotationLayerInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.annotation_layer._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AnnotationLayerInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AnnotationLayerInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.annotation_layer._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AnnotationLayerInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1AnnotationLayerRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.annotation_layer.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/related/{column_name}', params, keyArgs] as const
}

export function getApiV1AnnotationLayerRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnotationLayerRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1AnnotationLayerRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.annotation_layer
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AnnotationLayerRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AnnotationLayerRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1AnnotationLayerRelatedColumnNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1AnnotationLayerPkQueryKey(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/{pk}', params, keyArgs] as const
}

export function getApiV1AnnotationLayerPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnotationLayerPkQueryKey>
  >({
    queryKey: getApiV1AnnotationLayerPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .annotation_layer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AnnotationLayerPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AnnotationLayerPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1AnnotationLayerPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1AnnotationLayerPkMutationKey() {
  return ['api', '/api/v1/annotation_layer/{pk}', 'PUT'] as const
}

export function getPutApiV1AnnotationLayerPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AnnotationLayerPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.annotation_layer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1AnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1AnnotationLayerPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1AnnotationLayerPkMutationKey() {
  return ['api', '/api/v1/annotation_layer/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1AnnotationLayerPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AnnotationLayerPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.annotation_layer(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1AnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1AnnotationLayerPkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AnnotationLayerPkAnnotationIndexQueryKey(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/', params, keyArgs] as const
}

export function getApiV1AnnotationLayerPkAnnotationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnotationLayerPkAnnotationIndexQueryKey>
  >({
    queryKey: getApiV1AnnotationLayerPkAnnotationIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .annotation_layer(params)
        .annotation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AnnotationLayerPkAnnotationIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AnnotationLayerPkAnnotationIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1AnnotationLayerPkAnnotationIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1AnnotationLayerPkAnnotationIndexMutationKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/', 'POST'] as const
}

export function getPostApiV1AnnotationLayerPkAnnotationIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AnnotationLayerPkAnnotationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .annotation_layer(params)
        .annotation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1AnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1AnnotationLayerPkAnnotationIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1AnnotationLayerPkAnnotationIndexMutationKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/', 'DELETE'] as const
}

export function getDeleteApiV1AnnotationLayerPkAnnotationIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.annotation_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AnnotationLayerPkAnnotationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .annotation_layer(params)
        .annotation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1AnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1AnnotationLayerPkAnnotationIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AnnotationLayerPkAnnotationAnnotationIdQueryKey(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1AnnotationLayerPkAnnotationAnnotationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AnnotationLayerPkAnnotationAnnotationIdQueryKey>
  >({
    queryKey: getApiV1AnnotationLayerPkAnnotationAnnotationIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .annotation_layer(params)
        .annotation(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AnnotationLayerPkAnnotationAnnotationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AnnotationLayerPkAnnotationAnnotationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1AnnotationLayerPkAnnotationAnnotationIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1AnnotationLayerPkAnnotationAnnotationIdMutationKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}', 'PUT'] as const
}

export function getPutApiV1AnnotationLayerPkAnnotationAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1AnnotationLayerPkAnnotationAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .annotation_layer(params)
        .annotation(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1AnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1AnnotationLayerPkAnnotationAnnotationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1AnnotationLayerPkAnnotationAnnotationIdMutationKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}', 'DELETE'] as const
}

export function getDeleteApiV1AnnotationLayerPkAnnotationAnnotationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1AnnotationLayerPkAnnotationAnnotationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .annotation_layer(params)
        .annotation(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1AnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.annotation_layer>['annotation']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1AnnotationLayerPkAnnotationAnnotationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AssetsExportIndexQueryKey() {
  return ['api', '/api/v1/assets/export/'] as const
}

export function getApiV1AssetsExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.assets.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.assets.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AssetsExportIndexQueryKey>
  >({
    queryKey: getApiV1AssetsExportIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.assets.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AssetsExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.assets.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.assets.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AssetsExportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.assets.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AssetsExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1AssetsImportIndexMutationKey() {
  return ['api', '/api/v1/assets/import/', 'POST'] as const
}

export function getPostApiV1AssetsImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.assets.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.assets.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.assets.import.post>[0]
      options?: Parameters<typeof client.api.v1.assets.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AssetsImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.assets.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1AssetsImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.assets.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.assets.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.assets.import.post>[0]
            options?: Parameters<typeof client.api.v1.assets.import.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1AssetsImportIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1AvailableDomainsIndexQueryKey() {
  return ['api', '/api/v1/available_domains/'] as const
}

export function getApiV1AvailableDomainsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.available_domains.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.available_domains.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AvailableDomainsIndexQueryKey>
  >({
    queryKey: getApiV1AvailableDomainsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.available_domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1AvailableDomainsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.available_domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1AvailableDomainsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.available_domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1AvailableDomainsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1CachekeyInvalidateMutationKey() {
  return ['api', '/api/v1/cachekey/invalidate', 'POST'] as const
}

export function getPostApiV1CachekeyInvalidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.cachekey.invalidate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.cachekey.invalidate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.cachekey.invalidate.post>[0]
      options?: Parameters<typeof client.api.v1.cachekey.invalidate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CachekeyInvalidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.cachekey.invalidate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CachekeyInvalidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.cachekey.invalidate.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.cachekey.invalidate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.cachekey.invalidate.post>[0]
            options?: Parameters<typeof client.api.v1.cachekey.invalidate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CachekeyInvalidateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CanvasIndexQueryKey(
  options?: Parameters<typeof client.api.v1.canvas.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/', keyArgs] as const
}

export function getApiV1CanvasIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.canvas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasIndexQueryKey>
  >({
    queryKey: getApiV1CanvasIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.canvas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.canvas.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CanvasIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1CanvasIndexMutationKey() {
  return ['api', '/api/v1/canvas/', 'POST'] as const
}

export function getPostApiV1CanvasIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.canvas.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CanvasIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CanvasIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.canvas.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.canvas.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CanvasIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1CanvasIndexMutationKey() {
  return ['api', '/api/v1/canvas/', 'DELETE'] as const
}

export function getDeleteApiV1CanvasIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.canvas.delete>[0]
      options?: Parameters<typeof client.api.v1.canvas.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CanvasIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CanvasIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.canvas.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.canvas.delete>[0]
            options?: Parameters<typeof client.api.v1.canvas.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1CanvasIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CanvasInfoQueryKey(
  options?: Parameters<typeof client.api.v1.canvas._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/_info', keyArgs] as const
}

export function getApiV1CanvasInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.canvas._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasInfoQueryKey>
  >({
    queryKey: getApiV1CanvasInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.canvas._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.canvas._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CanvasInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1CanvasDraftQueryKey() {
  return ['api', '/api/v1/canvas/draft'] as const
}

export function getApiV1CanvasDraftQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.canvas.draft.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasDraftQueryKey>
  >({
    queryKey: getApiV1CanvasDraftQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.canvas.draft.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasDraft<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasDraftQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.canvas.draft.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CanvasDraftQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiV1CanvasDraftMutationKey() {
  return ['api', '/api/v1/canvas/draft', 'DELETE'] as const
}

export function getDeleteApiV1CanvasDraftMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.canvas.draft.delete>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CanvasDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas.draft.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CanvasDraft<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas.draft.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.canvas.draft.delete>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1CanvasDraftMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiV1CanvasDraftMutationKey() {
  return ['api', '/api/v1/canvas/draft', 'PATCH'] as const
}

export function getPatchApiV1CanvasDraftMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.patch>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.canvas.draft.patch>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiV1CanvasDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas.draft.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiV1CanvasDraft<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas.draft.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.canvas.draft.patch>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchApiV1CanvasDraftMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1CanvasDraftCommitMutationKey() {
  return ['api', '/api/v1/canvas/draft/commit', 'POST'] as const
}

export function getPostApiV1CanvasDraftCommitMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.canvas.draft.commit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.canvas.draft.commit.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CanvasDraftCommitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas.draft.commit.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CanvasDraftCommit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.canvas.draft.commit.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas.draft.commit.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CanvasDraftCommitMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1CanvasDraftRedoMutationKey() {
  return ['api', '/api/v1/canvas/draft/redo', 'POST'] as const
}

export function getPostApiV1CanvasDraftRedoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.redo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.canvas.draft.redo.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.canvas.draft.redo.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.redo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CanvasDraftRedoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas.draft.redo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CanvasDraftRedo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.redo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas.draft.redo.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.canvas.draft.redo.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.redo.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CanvasDraftRedoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1CanvasDraftUndoMutationKey() {
  return ['api', '/api/v1/canvas/draft/undo', 'POST'] as const
}

export function getPostApiV1CanvasDraftUndoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.undo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.canvas.draft.undo.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.canvas.draft.undo.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.undo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CanvasDraftUndoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas.draft.undo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CanvasDraftUndo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.undo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas.draft.undo.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.canvas.draft.undo.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.undo.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CanvasDraftUndoMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CanvasRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.canvas.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/related/{column_name}', params, keyArgs] as const
}

export function getApiV1CanvasRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1CanvasRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.canvas
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.canvas.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.canvas.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CanvasRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1CanvasSchemaQueryKey() {
  return ['api', '/api/v1/canvas/schema'] as const
}

export function getApiV1CanvasSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.canvas.schema.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasSchemaQueryKey>
  >({
    queryKey: getApiV1CanvasSchemaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.canvas.schema.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasSchema<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.canvas.schema.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CanvasSchemaQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1CanvasIdOrUuidDefinitionQueryKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
) {
  return ['api', '/api/v1/canvas/{id_or_uuid}/definition', params] as const
}

export function getApiV1CanvasIdOrUuidDefinitionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasIdOrUuidDefinitionQueryKey>
  >({
    queryKey: getApiV1CanvasIdOrUuidDefinitionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .canvas(params)
        .definition.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasIdOrUuidDefinition<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasIdOrUuidDefinitionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CanvasIdOrUuidDefinitionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1CanvasIdOrUuidDefinitionChangesQueryKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/{id_or_uuid}/definition/changes', params, keyArgs] as const
}

export function getApiV1CanvasIdOrUuidDefinitionChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasIdOrUuidDefinitionChangesQueryKey>
  >({
    queryKey: getApiV1CanvasIdOrUuidDefinitionChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .canvas(params)
        .definition.changes.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasIdOrUuidDefinitionChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasIdOrUuidDefinitionChangesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1CanvasIdOrUuidDefinitionChangesQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1CanvasIdOrUuidDraftMutationKey() {
  return ['api', '/api/v1/canvas/{id_or_uuid}/draft', 'POST'] as const
}

export function getPostApiV1CanvasIdOrUuidDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.canvas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['draft']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CanvasIdOrUuidDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas(params).draft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CanvasIdOrUuidDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['draft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['draft']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CanvasIdOrUuidDraftMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1CanvasIdOrUuidPlacementPlacementIdDataMutationKey() {
  return ['api', '/api/v1/canvas/{id_or_uuid}/placement/{placement_id}/data', 'POST'] as const
}

export function getPostApiV1CanvasIdOrUuidPlacementPlacementIdDataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['placement']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CanvasIdOrUuidPlacementPlacementIdDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .canvas(params)
        .placement(params2)
        .data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CanvasIdOrUuidPlacementPlacementIdData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.canvas>['placement']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CanvasIdOrUuidPlacementPlacementIdDataMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CanvasPkQueryKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/{pk}', params, keyArgs] as const
}

export function getApiV1CanvasPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasPkQueryKey>
  >({
    queryKey: getApiV1CanvasPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .canvas(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CanvasPkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1CanvasPkMutationKey() {
  return ['api', '/api/v1/canvas/{pk}', 'PUT'] as const
}

export function getPutApiV1CanvasPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.canvas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CanvasPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1CanvasPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1CanvasPkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1CanvasPkMutationKey() {
  return ['api', '/api/v1/canvas/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1CanvasPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.canvas>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CanvasPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.canvas(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CanvasPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1CanvasPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CanvasUuidStrVersionsIndexQueryKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
) {
  return ['api', '/api/v1/canvas/{uuid_str}/versions/', params] as const
}

export function getApiV1CanvasUuidStrVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasUuidStrVersionsIndexQueryKey>
  >({
    queryKey: getApiV1CanvasUuidStrVersionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .canvas(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasUuidStrVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasUuidStrVersionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CanvasUuidStrVersionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1CanvasUuidStrVersionsVersionUuidStrIndexQueryKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
) {
  return ['api', '/api/v1/canvas/{uuid_str}/versions/{version_uuid_str}/', params, params2] as const
}

export function getApiV1CanvasUuidStrVersionsVersionUuidStrIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CanvasUuidStrVersionsVersionUuidStrIndexQueryKey>
  >({
    queryKey: getApiV1CanvasUuidStrVersionsVersionUuidStrIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .canvas(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CanvasUuidStrVersionsVersionUuidStrIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CanvasUuidStrVersionsVersionUuidStrIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CanvasUuidStrVersionsVersionUuidStrIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1CanvasUuidStrVersionsVersionUuidStrRestoreMutationKey() {
  return ['api', '/api/v1/canvas/{uuid_str}/versions/{version_uuid_str}/restore', 'POST'] as const
}

export function getPostApiV1CanvasUuidStrVersionsVersionUuidStrRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CanvasUuidStrVersionsVersionUuidStrRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .canvas(params)
        .versions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CanvasUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.canvas>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CanvasUuidStrVersionsVersionUuidStrRestoreMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChartIndexQueryKey(
  options?: Parameters<typeof client.api.v1.chart.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/', keyArgs] as const
}

export function getApiV1ChartIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.chart.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartIndexQueryKey>
  >({
    queryKey: getApiV1ChartIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.chart.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.chart.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ChartIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ChartIndexMutationKey() {
  return ['api', '/api/v1/chart/', 'POST'] as const
}

export function getPostApiV1ChartIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.chart.post>[0]
      options?: Parameters<typeof client.api.v1.chart.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.chart.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.chart.post>[0]
            options?: Parameters<typeof client.api.v1.chart.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ChartIndexMutationKey() {
  return ['api', '/api/v1/chart/', 'DELETE'] as const
}

export function getDeleteApiV1ChartIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.chart.delete>[0]
      options?: Parameters<typeof client.api.v1.chart.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ChartIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.chart.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.chart.delete>[0]
            options?: Parameters<typeof client.api.v1.chart.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ChartIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChartInfoQueryKey(
  options?: Parameters<typeof client.api.v1.chart._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/_info', keyArgs] as const
}

export function getApiV1ChartInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.chart._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.chart._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartInfoQueryKey>
  >({
    queryKey: getApiV1ChartInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.chart._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.chart._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.chart._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.chart._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ChartInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ChartDataMutationKey() {
  return ['api', '/api/v1/chart/data', 'POST'] as const
}

export function getPostApiV1ChartDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.data.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.chart.data.post>[0]
      options?: Parameters<typeof client.api.v1.chart.data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart.data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartData<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.chart.data.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.chart.data.post>[0]
            options?: Parameters<typeof client.api.v1.chart.data.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartDataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChartDataStopMutationKey() {
  return ['api', '/api/v1/chart/data/stop', 'POST'] as const
}

export function getPostApiV1ChartDataStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.data.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.chart.data.stop.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.chart.data.stop.post>[0]
      options?: Parameters<typeof client.api.v1.chart.data.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartDataStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart.data.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartDataStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.data.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.chart.data.stop.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.chart.data.stop.post>[0]
            options?: Parameters<typeof client.api.v1.chart.data.stop.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartDataStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChartExportIndexQueryKey(
  options?: Parameters<typeof client.api.v1.chart.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/export/', keyArgs] as const
}

export function getApiV1ChartExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.chart.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.chart.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartExportIndexQueryKey>
  >({
    queryKey: getApiV1ChartExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.chart.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.chart.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.chart.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartExportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.chart.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ChartExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ChartFavoriteStatusIndexQueryKey(
  options?: Parameters<typeof client.api.v1.chart.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/favorite_status/', keyArgs] as const
}

export function getApiV1ChartFavoriteStatusIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.chart.favorite_status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartFavoriteStatusIndexQueryKey>
  >({
    queryKey: getApiV1ChartFavoriteStatusIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.chart.favorite_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartFavoriteStatusIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.chart.favorite_status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartFavoriteStatusIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1ChartImportIndexMutationKey() {
  return ['api', '/api/v1/chart/import/', 'POST'] as const
}

export function getPostApiV1ChartImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.chart.import.post>[0]
      options?: Parameters<typeof client.api.v1.chart.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.chart.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.chart.import.post>[0]
            options?: Parameters<typeof client.api.v1.chart.import.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartImportIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChartRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.chart.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/related/{column_name}', params, keyArgs] as const
}

export function getApiV1ChartRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1ChartRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.chart
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.chart.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ChartWarmUpCacheMutationKey() {
  return ['api', '/api/v1/chart/warm_up_cache', 'PUT'] as const
}

export function getPutApiV1ChartWarmUpCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.chart.warm_up_cache.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.chart.warm_up_cache.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[0]
      options?: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ChartWarmUpCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart.warm_up_cache.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ChartWarmUpCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.chart.warm_up_cache.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.chart.warm_up_cache.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[0]
            options?: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ChartWarmUpCacheMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChartIdOrUuidQueryKey(params: Parameters<typeof client.api.v1.chart>[0]) {
  return ['api', '/api/v1/chart/{id_or_uuid}', params] as const
}

export function getApiV1ChartIdOrUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartIdOrUuidQueryKey>
  >({
    queryKey: getApiV1ChartIdOrUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartIdOrUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartIdOrUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartIdOrUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ChartPkMutationKey() {
  return ['api', '/api/v1/chart/{pk}', 'PUT'] as const
}

export function getPutApiV1ChartPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.chart>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ChartPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ChartPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ChartPkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ChartPkMutationKey() {
  return ['api', '/api/v1/chart/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1ChartPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.chart>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ChartPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ChartPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ChartPkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChartPkCacheScreenshotIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/{pk}/cache_screenshot/', params, keyArgs] as const
}

export function getApiV1ChartPkCacheScreenshotIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartPkCacheScreenshotIndexQueryKey>
  >({
    queryKey: getApiV1ChartPkCacheScreenshotIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .cache_screenshot.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartPkCacheScreenshotIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartPkCacheScreenshotIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartPkCacheScreenshotIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChartPkDataIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/{pk}/data/', params, keyArgs] as const
}

export function getApiV1ChartPkDataIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['data']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartPkDataIndexQueryKey>
  >({
    queryKey: getApiV1ChartPkDataIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .data.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartPkDataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartPkDataIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['data']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartPkDataIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChartPkDeckLayersIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
) {
  return ['api', '/api/v1/chart/{pk}/deck_layers/', params] as const
}

export function getApiV1ChartPkDeckLayersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartPkDeckLayersIndexQueryKey>
  >({
    queryKey: getApiV1ChartPkDeckLayersIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .deck_layers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartPkDeckLayersIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartPkDeckLayersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartPkDeckLayersIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1ChartPkFavoritesIndexMutationKey() {
  return ['api', '/api/v1/chart/{pk}/favorites/', 'POST'] as const
}

export function getPostApiV1ChartPkFavoritesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.chart>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartPkFavoritesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart(params).favorites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartPkFavoritesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ChartPkFavoritesIndexMutationKey() {
  return ['api', '/api/v1/chart/{pk}/favorites/', 'DELETE'] as const
}

export function getDeleteApiV1ChartPkFavoritesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.chart>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ChartPkFavoritesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart(params).favorites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ChartPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ChartPkFavoritesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ChartPkScreenshotDigestIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['screenshot']>[0],
) {
  return ['api', '/api/v1/chart/{pk}/screenshot/{digest}/', params, params2] as const
}

export function getApiV1ChartPkScreenshotDigestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['screenshot']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartPkScreenshotDigestIndexQueryKey>
  >({
    queryKey: getApiV1ChartPkScreenshotDigestIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .screenshot(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartPkScreenshotDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.chart>['screenshot']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartPkScreenshotDigestIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartPkScreenshotDigestIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChartPkThumbnailDigestIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['thumbnail']>[0],
) {
  return ['api', '/api/v1/chart/{pk}/thumbnail/{digest}/', params, params2] as const
}

export function getApiV1ChartPkThumbnailDigestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['thumbnail']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartPkThumbnailDigestIndexQueryKey>
  >({
    queryKey: getApiV1ChartPkThumbnailDigestIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .thumbnail(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.chart>['thumbnail']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartPkThumbnailDigestIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartPkThumbnailDigestIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChartUuidStrActivityIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/{uuid_str}/activity/', params, keyArgs] as const
}

export function getApiV1ChartUuidStrActivityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['activity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartUuidStrActivityIndexQueryKey>
  >({
    queryKey: getApiV1ChartUuidStrActivityIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartUuidStrActivityIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartUuidStrActivityIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['activity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartUuidStrActivityIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChartUuidStrVersionsIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
) {
  return ['api', '/api/v1/chart/{uuid_str}/versions/', params] as const
}

export function getApiV1ChartUuidStrVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartUuidStrVersionsIndexQueryKey>
  >({
    queryKey: getApiV1ChartUuidStrVersionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartUuidStrVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartUuidStrVersionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartUuidStrVersionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ChartUuidStrVersionsVersionUuidStrIndexQueryKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
) {
  return ['api', '/api/v1/chart/{uuid_str}/versions/{version_uuid_str}/', params, params2] as const
}

export function getApiV1ChartUuidStrVersionsVersionUuidStrIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ChartUuidStrVersionsVersionUuidStrIndexQueryKey>
  >({
    queryKey: getApiV1ChartUuidStrVersionsVersionUuidStrIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ChartUuidStrVersionsVersionUuidStrIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ChartUuidStrVersionsVersionUuidStrIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ChartUuidStrVersionsVersionUuidStrIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1ChartUuidStrVersionsVersionUuidStrRestoreMutationKey() {
  return ['api', '/api/v1/chart/{uuid_str}/versions/{version_uuid_str}/restore', 'POST'] as const
}

export function getPostApiV1ChartUuidStrVersionsVersionUuidStrRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartUuidStrVersionsVersionUuidStrRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .chart(params)
        .versions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartUuidStrVersionsVersionUuidStrRestoreMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChartUuidPurgeMutationKey() {
  return ['api', '/api/v1/chart/{uuid}/purge', 'POST'] as const
}

export function getPostApiV1ChartUuidPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.chart>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartUuidPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart(params).purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartUuidPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['purge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartUuidPurgeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ChartUuidRestoreMutationKey() {
  return ['api', '/api/v1/chart/{uuid}/restore', 'POST'] as const
}

export function getPostApiV1ChartUuidRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.chart>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ChartUuidRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.chart(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ChartUuidRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.chart>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ChartUuidRestoreMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CssTemplateIndexQueryKey(
  options?: Parameters<typeof client.api.v1.css_template.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/', keyArgs] as const
}

export function getApiV1CssTemplateIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.css_template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.css_template.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.css_template.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CssTemplateIndexQueryKey>
  >({
    queryKey: getApiV1CssTemplateIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.css_template.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CssTemplateIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.css_template.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.css_template.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CssTemplateIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.css_template.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CssTemplateIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1CssTemplateIndexMutationKey() {
  return ['api', '/api/v1/css_template/', 'POST'] as const
}

export function getPostApiV1CssTemplateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.css_template.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.css_template.post>[0]
      options?: Parameters<typeof client.api.v1.css_template.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1CssTemplateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.css_template.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1CssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.css_template.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.css_template.post>[0]
            options?: Parameters<typeof client.api.v1.css_template.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1CssTemplateIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1CssTemplateIndexMutationKey() {
  return ['api', '/api/v1/css_template/', 'DELETE'] as const
}

export function getDeleteApiV1CssTemplateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.css_template.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.css_template.delete>[0]
      options?: Parameters<typeof client.api.v1.css_template.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CssTemplateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.css_template.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.css_template.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.css_template.delete>[0]
            options?: Parameters<typeof client.api.v1.css_template.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1CssTemplateIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1CssTemplateInfoQueryKey(
  options?: Parameters<typeof client.api.v1.css_template._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/_info', keyArgs] as const
}

export function getApiV1CssTemplateInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.css_template._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CssTemplateInfoQueryKey>
  >({
    queryKey: getApiV1CssTemplateInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.css_template._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CssTemplateInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CssTemplateInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.css_template._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CssTemplateInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1CssTemplateRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.css_template.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.css_template.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/related/{column_name}', params, keyArgs] as const
}

export function getApiV1CssTemplateRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.css_template.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CssTemplateRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1CssTemplateRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.css_template
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CssTemplateRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.css_template.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CssTemplateRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.css_template.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CssTemplateRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1CssTemplatePkQueryKey(
  params: Parameters<typeof client.api.v1.css_template>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.css_template>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/{pk}', params, keyArgs] as const
}

export function getApiV1CssTemplatePkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.css_template>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CssTemplatePkQueryKey>
  >({
    queryKey: getApiV1CssTemplatePkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .css_template(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CssTemplatePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.css_template>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CssTemplatePkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.css_template>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1CssTemplatePkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1CssTemplatePkMutationKey() {
  return ['api', '/api/v1/css_template/{pk}', 'PUT'] as const
}

export function getPutApiV1CssTemplatePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.css_template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1CssTemplatePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.css_template(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1CssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.css_template>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1CssTemplatePkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1CssTemplatePkMutationKey() {
  return ['api', '/api/v1/css_template/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1CssTemplatePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.css_template>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1CssTemplatePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.css_template(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1CssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.css_template>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1CssTemplatePkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardIndexQueryKey(
  options?: Parameters<typeof client.api.v1.dashboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/', keyArgs] as const
}

export function getApiV1DashboardIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.dashboard.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardIndexQueryKey>
  >({
    queryKey: getApiV1DashboardIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dashboard.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DashboardIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DashboardIndexMutationKey() {
  return ['api', '/api/v1/dashboard/', 'POST'] as const
}

export function getPostApiV1DashboardIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.dashboard.post>[0]
      options?: Parameters<typeof client.api.v1.dashboard.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dashboard.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.dashboard.post>[0]
            options?: Parameters<typeof client.api.v1.dashboard.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DashboardIndexMutationKey() {
  return ['api', '/api/v1/dashboard/', 'DELETE'] as const
}

export function getDeleteApiV1DashboardIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.dashboard.delete>[0]
      options?: Parameters<typeof client.api.v1.dashboard.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DashboardIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dashboard.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.dashboard.delete>[0]
            options?: Parameters<typeof client.api.v1.dashboard.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DashboardIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardInfoQueryKey(
  options?: Parameters<typeof client.api.v1.dashboard._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/_info', keyArgs] as const
}

export function getApiV1DashboardInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.dashboard._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardInfoQueryKey>
  >({
    queryKey: getApiV1DashboardInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dashboard._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DashboardInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DashboardExportIndexQueryKey(
  options?: Parameters<typeof client.api.v1.dashboard.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/export/', keyArgs] as const
}

export function getApiV1DashboardExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.dashboard.export.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardExportIndexQueryKey>
  >({
    queryKey: getApiV1DashboardExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardExportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dashboard.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DashboardExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DashboardExportXlsxDownloadJobIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.download>[0],
) {
  return ['api', '/api/v1/dashboard/export_xlsx/download/{job_id}/', params] as const
}

export function getApiV1DashboardExportXlsxDownloadJobIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.download>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardExportXlsxDownloadJobIdIndexQueryKey>
  >({
    queryKey: getApiV1DashboardExportXlsxDownloadJobIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard.export_xlsx
        .download(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardExportXlsxDownloadJobIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard.export_xlsx.download>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardExportXlsxDownloadJobIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardExportXlsxDownloadJobIdIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardExportXlsxStatusJobIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.status>[0],
) {
  return ['api', '/api/v1/dashboard/export_xlsx/status/{job_id}/', params] as const
}

export function getApiV1DashboardExportXlsxStatusJobIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.status>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardExportXlsxStatusJobIdIndexQueryKey>
  >({
    queryKey: getApiV1DashboardExportXlsxStatusJobIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard.export_xlsx
        .status(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardExportXlsxStatusJobIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard.export_xlsx.status>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardExportXlsxStatusJobIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardExportXlsxStatusJobIdIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardFavoriteStatusIndexQueryKey(
  options?: Parameters<typeof client.api.v1.dashboard.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/favorite_status/', keyArgs] as const
}

export function getApiV1DashboardFavoriteStatusIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.dashboard.favorite_status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardFavoriteStatusIndexQueryKey>
  >({
    queryKey: getApiV1DashboardFavoriteStatusIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard.favorite_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardFavoriteStatusIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dashboard.favorite_status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardFavoriteStatusIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DashboardImportIndexMutationKey() {
  return ['api', '/api/v1/dashboard/import/', 'POST'] as const
}

export function getPostApiV1DashboardImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.dashboard.import.post>[0]
      options?: Parameters<typeof client.api.v1.dashboard.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dashboard.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.dashboard.import.post>[0]
            options?: Parameters<typeof client.api.v1.dashboard.import.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardImportIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardPermalinkKeyQueryKey(
  params: Parameters<typeof client.api.v1.dashboard.permalink>[0],
) {
  return ['api', '/api/v1/dashboard/permalink/{key}', params] as const
}

export function getApiV1DashboardPermalinkKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.permalink>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardPermalinkKeyQueryKey>
  >({
    queryKey: getApiV1DashboardPermalinkKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard
        .permalink(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardPermalinkKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard.permalink>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardPermalinkKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardPermalinkKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.dashboard.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/related/{column_name}', params, keyArgs] as const
}

export function getApiV1DashboardRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1DashboardRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dashboard
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardIdOrSlugQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{id_or_slug}', params, keyArgs] as const
}

export function getApiV1DashboardIdOrSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardIdOrSlugQueryKey>
  >({
    queryKey: getApiV1DashboardIdOrSlugQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardIdOrSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardIdOrSlugQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardIdOrSlugQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardIdOrSlugChartsQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/charts', params] as const
}

export function getApiV1DashboardIdOrSlugChartsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardIdOrSlugChartsQueryKey>
  >({
    queryKey: getApiV1DashboardIdOrSlugChartsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .charts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardIdOrSlugCharts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardIdOrSlugChartsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardIdOrSlugChartsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DashboardIdOrSlugCopyIndexMutationKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/copy/', 'POST'] as const
}

export function getPostApiV1DashboardIdOrSlugCopyIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardIdOrSlugCopyIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).copy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardIdOrSlugCopyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardIdOrSlugCopyIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardIdOrSlugDatasetsQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/datasets', params] as const
}

export function getApiV1DashboardIdOrSlugDatasetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardIdOrSlugDatasetsQueryKey>
  >({
    queryKey: getApiV1DashboardIdOrSlugDatasetsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .datasets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardIdOrSlugDatasets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardIdOrSlugDatasetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardIdOrSlugDatasetsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardIdOrSlugEmbeddedQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', params] as const
}

export function getApiV1DashboardIdOrSlugEmbeddedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardIdOrSlugEmbeddedQueryKey>
  >({
    queryKey: getApiV1DashboardIdOrSlugEmbeddedQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .embedded.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardIdOrSlugEmbedded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardIdOrSlugEmbeddedQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardIdOrSlugEmbeddedQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1DashboardIdOrSlugEmbeddedMutationKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', 'PUT'] as const
}

export function getPutApiV1DashboardIdOrSlugEmbeddedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DashboardIdOrSlugEmbeddedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).embedded.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DashboardIdOrSlugEmbeddedMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DashboardIdOrSlugEmbeddedMutationKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', 'POST'] as const
}

export function getPostApiV1DashboardIdOrSlugEmbeddedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardIdOrSlugEmbeddedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).embedded.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardIdOrSlugEmbeddedMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DashboardIdOrSlugEmbeddedMutationKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', 'DELETE'] as const
}

export function getDeleteApiV1DashboardIdOrSlugEmbeddedMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DashboardIdOrSlugEmbeddedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).embedded.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DashboardIdOrSlugEmbeddedMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardIdOrSlugTabsQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/tabs', params] as const
}

export function getApiV1DashboardIdOrSlugTabsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardIdOrSlugTabsQueryKey>
  >({
    queryKey: getApiV1DashboardIdOrSlugTabsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .tabs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardIdOrSlugTabs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardIdOrSlugTabsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardIdOrSlugTabsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1DashboardPkMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}', 'PUT'] as const
}

export function getPutApiV1DashboardPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DashboardPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DashboardPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DashboardPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DashboardPkMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1DashboardPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DashboardPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DashboardPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DashboardPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DashboardPkCacheDashboardScreenshotIndexMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/cache_dashboard_screenshot/', 'POST'] as const
}

export function getPostApiV1DashboardPkCacheDashboardScreenshotIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardPkCacheDashboardScreenshotIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .cache_dashboard_screenshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardPkCacheDashboardScreenshotIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardPkCacheDashboardScreenshotIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1DashboardPkChartCustomizationsMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/chart_customizations', 'PUT'] as const
}

export function getPutApiV1DashboardPkChartCustomizationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DashboardPkChartCustomizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .chart_customizations.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DashboardPkChartCustomizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DashboardPkChartCustomizationsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1DashboardPkColorsMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/colors', 'PUT'] as const
}

export function getPutApiV1DashboardPkColorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DashboardPkColorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).colors.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DashboardPkColors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DashboardPkColorsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardPkExportAsExampleIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{pk}/export_as_example/', params, keyArgs] as const
}

export function getApiV1DashboardPkExportAsExampleIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardPkExportAsExampleIndexQueryKey>
  >({
    queryKey: getApiV1DashboardPkExportAsExampleIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .export_as_example.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardPkExportAsExampleIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardPkExportAsExampleIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardPkExportAsExampleIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DashboardPkExportXlsxIndexMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/export_xlsx/', 'POST'] as const
}

export function getPostApiV1DashboardPkExportXlsxIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardPkExportXlsxIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).export_xlsx.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardPkExportXlsxIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardPkExportXlsxIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DashboardPkFavoritesIndexMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/favorites/', 'POST'] as const
}

export function getPostApiV1DashboardPkFavoritesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardPkFavoritesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).favorites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardPkFavoritesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DashboardPkFavoritesIndexMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/favorites/', 'DELETE'] as const
}

export function getDeleteApiV1DashboardPkFavoritesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DashboardPkFavoritesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).favorites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DashboardPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DashboardPkFavoritesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DashboardPkFilterStateMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/filter_state', 'POST'] as const
}

export function getPostApiV1DashboardPkFilterStateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardPkFilterStateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).filter_state.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardPkFilterState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardPkFilterStateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardPkFilterStateKeyQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
) {
  return ['api', '/api/v1/dashboard/{pk}/filter_state/{key}', params, params2] as const
}

export function getApiV1DashboardPkFilterStateKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardPkFilterStateKeyQueryKey>
  >({
    queryKey: getApiV1DashboardPkFilterStateKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .filter_state(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardPkFilterStateKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardPkFilterStateKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardPkFilterStateKeyQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1DashboardPkFilterStateKeyMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/filter_state/{key}', 'PUT'] as const
}

export function getPutApiV1DashboardPkFilterStateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DashboardPkFilterStateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .filter_state(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DashboardPkFilterStateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DashboardPkFilterStateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DashboardPkFilterStateKeyMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/filter_state/{key}', 'DELETE'] as const
}

export function getDeleteApiV1DashboardPkFilterStateKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DashboardPkFilterStateKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .filter_state(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DashboardPkFilterStateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DashboardPkFilterStateKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1DashboardPkFiltersMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/filters', 'PUT'] as const
}

export function getPutApiV1DashboardPkFiltersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DashboardPkFiltersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).filters.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DashboardPkFilters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DashboardPkFiltersMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DashboardPkPermalinkMutationKey() {
  return ['api', '/api/v1/dashboard/{pk}/permalink', 'POST'] as const
}

export function getPostApiV1DashboardPkPermalinkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardPkPermalinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).permalink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardPkPermalink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardPkPermalinkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DashboardPkScreenshotDigestIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['screenshot']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{pk}/screenshot/{digest}/', params, params2, keyArgs] as const
}

export function getApiV1DashboardPkScreenshotDigestIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['screenshot']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardPkScreenshotDigestIndexQueryKey>
  >({
    queryKey: getApiV1DashboardPkScreenshotDigestIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .screenshot(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardPkScreenshotDigestIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dashboard>['screenshot']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardPkScreenshotDigestIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardPkScreenshotDigestIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardPkThumbnailDigestIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>[0],
) {
  return ['api', '/api/v1/dashboard/{pk}/thumbnail/{digest}/', params, params2] as const
}

export function getApiV1DashboardPkThumbnailDigestIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardPkThumbnailDigestIndexQueryKey>
  >({
    queryKey: getApiV1DashboardPkThumbnailDigestIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .thumbnail(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardPkThumbnailDigestIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardPkThumbnailDigestIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardPkThumbnailDigestIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardUuidStrActivityIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{uuid_str}/activity/', params, keyArgs] as const
}

export function getApiV1DashboardUuidStrActivityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardUuidStrActivityIndexQueryKey>
  >({
    queryKey: getApiV1DashboardUuidStrActivityIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardUuidStrActivityIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardUuidStrActivityIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardUuidStrActivityIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardUuidStrVersionsIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{uuid_str}/versions/', params] as const
}

export function getApiV1DashboardUuidStrVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardUuidStrVersionsIndexQueryKey>
  >({
    queryKey: getApiV1DashboardUuidStrVersionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardUuidStrVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardUuidStrVersionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardUuidStrVersionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DashboardUuidStrVersionsVersionUuidStrIndexQueryKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/dashboard/{uuid_str}/versions/{version_uuid_str}/',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1DashboardUuidStrVersionsVersionUuidStrIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DashboardUuidStrVersionsVersionUuidStrIndexQueryKey>
  >({
    queryKey: getApiV1DashboardUuidStrVersionsVersionUuidStrIndexQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DashboardUuidStrVersionsVersionUuidStrIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DashboardUuidStrVersionsVersionUuidStrIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DashboardUuidStrVersionsVersionUuidStrIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DashboardUuidStrVersionsVersionUuidStrRestoreMutationKey() {
  return [
    'api',
    '/api/v1/dashboard/{uuid_str}/versions/{version_uuid_str}/restore',
    'POST',
  ] as const
}

export function getPostApiV1DashboardUuidStrVersionsVersionUuidStrRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardUuidStrVersionsVersionUuidStrRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dashboard(params)
        .versions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.dashboard>['versions']
                >['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1DashboardUuidStrVersionsVersionUuidStrRestoreMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DashboardUuidPurgeMutationKey() {
  return ['api', '/api/v1/dashboard/{uuid}/purge', 'POST'] as const
}

export function getPostApiV1DashboardUuidPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardUuidPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardUuidPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardUuidPurgeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DashboardUuidRestoreMutationKey() {
  return ['api', '/api/v1/dashboard/{uuid}/restore', 'POST'] as const
}

export function getPostApiV1DashboardUuidRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dashboard>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DashboardUuidRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dashboard(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DashboardUuidRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dashboard>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DashboardUuidRestoreMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatabaseIndexQueryKey(
  options?: Parameters<typeof client.api.v1.database.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/', keyArgs] as const
}

export function getApiV1DatabaseIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.database.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabaseIndexQueryKey>
  >({
    queryKey: getApiV1DatabaseIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.database.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabaseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabaseIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.database.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatabaseIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DatabaseIndexMutationKey() {
  return ['api', '/api/v1/database/', 'POST'] as const
}

export function getPostApiV1DatabaseIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.database.post>[0]
      options?: Parameters<typeof client.api.v1.database.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabaseIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabaseIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.database.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.database.post>[0]
            options?: Parameters<typeof client.api.v1.database.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabaseIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatabaseInfoQueryKey(
  options?: Parameters<typeof client.api.v1.database._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/_info', keyArgs] as const
}

export function getApiV1DatabaseInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.database._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.database._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabaseInfoQueryKey>
  >({
    queryKey: getApiV1DatabaseInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.database._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabaseInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabaseInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.database._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatabaseInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DatabaseAvailableIndexQueryKey() {
  return ['api', '/api/v1/database/available/'] as const
}

export function getApiV1DatabaseAvailableIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.available.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.database.available.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabaseAvailableIndexQueryKey>
  >({
    queryKey: getApiV1DatabaseAvailableIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.database.available.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabaseAvailableIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.available.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabaseAvailableIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.database.available.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatabaseAvailableIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DatabaseExportIndexQueryKey(
  options?: Parameters<typeof client.api.v1.database.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/export/', keyArgs] as const
}

export function getApiV1DatabaseExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.export.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.database.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabaseExportIndexQueryKey>
  >({
    queryKey: getApiV1DatabaseExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.database.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabaseExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabaseExportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.database.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatabaseExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DatabaseImportIndexMutationKey() {
  return ['api', '/api/v1/database/import/', 'POST'] as const
}

export function getPostApiV1DatabaseImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.database.import.post>[0]
      options?: Parameters<typeof client.api.v1.database.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabaseImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabaseImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.database.import.post>[0]
            options?: Parameters<typeof client.api.v1.database.import.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabaseImportIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatabaseOauth2IndexQueryKey(
  options?: Parameters<typeof client.api.v1.database.oauth2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/oauth2/', keyArgs] as const
}

export function getApiV1DatabaseOauth2IndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.database.oauth2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabaseOauth2IndexQueryKey>
  >({
    queryKey: getApiV1DatabaseOauth2IndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.database.oauth2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabaseOauth2Index<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabaseOauth2IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.database.oauth2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatabaseOauth2IndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DatabaseRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.database.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/related/{column_name}', params, keyArgs] as const
}

export function getApiV1DatabaseRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabaseRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1DatabaseRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.database
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabaseRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabaseRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabaseRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatabaseTestConnectionIndexMutationKey() {
  return ['api', '/api/v1/database/test_connection/', 'POST'] as const
}

export function getPostApiV1DatabaseTestConnectionIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.test_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.test_connection.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.database.test_connection.post>[0]
      options?: Parameters<typeof client.api.v1.database.test_connection.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabaseTestConnectionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database.test_connection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabaseTestConnectionIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.test_connection.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database.test_connection.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.database.test_connection.post>[0]
            options?: Parameters<typeof client.api.v1.database.test_connection.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabaseTestConnectionIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatabaseUploadMetadataIndexMutationKey() {
  return ['api', '/api/v1/database/upload_metadata/', 'POST'] as const
}

export function getPostApiV1DatabaseUploadMetadataIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.upload_metadata.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.upload_metadata.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.database.upload_metadata.post>[0]
      options?: Parameters<typeof client.api.v1.database.upload_metadata.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabaseUploadMetadataIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database.upload_metadata.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabaseUploadMetadataIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.upload_metadata.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database.upload_metadata.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.database.upload_metadata.post>[0]
            options?: Parameters<typeof client.api.v1.database.upload_metadata.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabaseUploadMetadataIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatabaseValidateParametersIndexMutationKey() {
  return ['api', '/api/v1/database/validate_parameters/', 'POST'] as const
}

export function getPostApiV1DatabaseValidateParametersIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.validate_parameters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.validate_parameters.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.database.validate_parameters.post>[0]
      options?: Parameters<typeof client.api.v1.database.validate_parameters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabaseValidateParametersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database.validate_parameters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabaseValidateParametersIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.validate_parameters.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.database.validate_parameters.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.database.validate_parameters.post>[0]
            options?: Parameters<typeof client.api.v1.database.validate_parameters.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabaseValidateParametersIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatabasePkQueryKey(params: Parameters<typeof client.api.v1.database>[0]) {
  return ['api', '/api/v1/database/{pk}', params] as const
}

export function getApiV1DatabasePkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkQueryKey>
  >({
    queryKey: getApiV1DatabasePkQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatabasePkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1DatabasePkMutationKey() {
  return ['api', '/api/v1/database/{pk}', 'PUT'] as const
}

export function getPutApiV1DatabasePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.database>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.database>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DatabasePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.database>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.database>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DatabasePkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DatabasePkMutationKey() {
  return ['api', '/api/v1/database/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1DatabasePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DatabasePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DatabasePkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatabasePkCatalogsIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['catalogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/catalogs/', params, keyArgs] as const
}

export function getApiV1DatabasePkCatalogsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['catalogs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkCatalogsIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkCatalogsIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .catalogs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkCatalogsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkCatalogsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['catalogs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkCatalogsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkConnectionQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/connection', params] as const
}

export function getApiV1DatabasePkConnectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['connection']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkConnectionQueryKey>
  >({
    queryKey: getApiV1DatabasePkConnectionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .connection.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkConnection<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkConnectionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['connection']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkConnectionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkEncryptedExtraHintsIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/encrypted_extra_hints/', params] as const
}

export function getApiV1DatabasePkEncryptedExtraHintsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkEncryptedExtraHintsIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkEncryptedExtraHintsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .encrypted_extra_hints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkEncryptedExtraHintsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkEncryptedExtraHintsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkEncryptedExtraHintsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkFunctionNamesIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/function_names/', params] as const
}

export function getApiV1DatabasePkFunctionNamesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['function_names']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkFunctionNamesIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkFunctionNamesIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .function_names.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkFunctionNamesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkFunctionNamesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['function_names']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkFunctionNamesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkOauth2TokensIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/oauth2_tokens/', params, keyArgs] as const
}

export function getApiV1DatabasePkOauth2TokensIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkOauth2TokensIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkOauth2TokensIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .oauth2_tokens.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkOauth2TokensIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkOauth2TokensIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkOauth2TokensIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatabasePkOauth2TokensAllIndexMutationKey() {
  return ['api', '/api/v1/database/{pk}/oauth2_tokens/all/', 'POST'] as const
}

export function getPostApiV1DatabasePkOauth2TokensAllIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabasePkOauth2TokensAllIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .oauth2_tokens.all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabasePkOauth2TokensAllIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabasePkOauth2TokensAllIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatabasePkOauth2TokensDeleteIndexMutationKey() {
  return ['api', '/api/v1/database/{pk}/oauth2_tokens/delete/', 'POST'] as const
}

export function getPostApiV1DatabasePkOauth2TokensDeleteIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabasePkOauth2TokensDeleteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .oauth2_tokens.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabasePkOauth2TokensDeleteIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabasePkOauth2TokensDeleteIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatabasePkRelatedObjectsIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/related_objects/', params] as const
}

export function getApiV1DatabasePkRelatedObjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['related_objects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkRelatedObjectsIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkRelatedObjectsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .related_objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkRelatedObjectsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkRelatedObjectsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['related_objects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkRelatedObjectsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkSchemasIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/schemas/', params, keyArgs] as const
}

export function getApiV1DatabasePkSchemasIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['schemas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkSchemasIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkSchemasIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkSchemasIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkSchemasIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['schemas']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkSchemasIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkSchemasAccessForFileUploadIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/schemas_access_for_file_upload/', params] as const
}

export function getApiV1DatabasePkSchemasAccessForFileUploadIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<
    ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkSchemasAccessForFileUploadIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkSchemasAccessForFileUploadIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .schemas_access_for_file_upload.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkSchemasAccessForFileUploadIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkSchemasAccessForFileUploadIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkSchemasAccessForFileUploadIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkSelectStarTableNameIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
) {
  return ['api', '/api/v1/database/{pk}/select_star/{table_name}/', params, params2] as const
}

export function getApiV1DatabasePkSelectStarTableNameIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkSelectStarTableNameIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkSelectStarTableNameIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .select_star(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkSelectStarTableNameIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkSelectStarTableNameIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkSelectStarTableNameIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkSelectStarTableNameSchemaNameIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>[0],
) {
  return [
    'api',
    '/api/v1/database/{pk}/select_star/{table_name}/{schema_name}/',
    params,
    params2,
    params3,
  ] as const
}

export function getApiV1DatabasePkSelectStarTableNameSchemaNameIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkSelectStarTableNameSchemaNameIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkSelectStarTableNameSchemaNameIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .select_star(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkSelectStarTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkSelectStarTableNameSchemaNameIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkSelectStarTableNameSchemaNameIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatabasePkSyncPermissionsIndexMutationKey() {
  return ['api', '/api/v1/database/{pk}/sync_permissions/', 'POST'] as const
}

export function getPostApiV1DatabasePkSyncPermissionsIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabasePkSyncPermissionsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .sync_permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabasePkSyncPermissionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.database>['sync_permissions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['sync_permissions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabasePkSyncPermissionsIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatabasePkTableTableNameSchemaNameIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['table']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>[0],
) {
  return [
    'api',
    '/api/v1/database/{pk}/table/{table_name}/{schema_name}/',
    params,
    params2,
    params3,
  ] as const
}

export function getApiV1DatabasePkTableTableNameSchemaNameIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['table']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkTableTableNameSchemaNameIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkTableTableNameSchemaNameIndexQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .table(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkTableTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.database>['table']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkTableTableNameSchemaNameIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkTableTableNameSchemaNameIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkTableExtraTableNameSchemaNameIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['table_extra']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>[0],
) {
  return [
    'api',
    '/api/v1/database/{pk}/table_extra/{table_name}/{schema_name}/',
    params,
    params2,
    params3,
  ] as const
}

export function getApiV1DatabasePkTableExtraTableNameSchemaNameIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['table_extra']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkTableExtraTableNameSchemaNameIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkTableExtraTableNameSchemaNameIndexQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .table_extra(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkTableExtraTableNameSchemaNameIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.database>['table_extra']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkTableExtraTableNameSchemaNameIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkTableExtraTableNameSchemaNameIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkTableMetadataIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options: Parameters<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/table_metadata/', params, keyArgs] as const
}

export function getApiV1DatabasePkTableMetadataIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options: Parameters<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkTableMetadataIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkTableMetadataIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .table_metadata.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkTableMetadataIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkTableMetadataIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1DatabasePkTableMetadataIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkTableMetadataExtraIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/table_metadata/extra/', params, keyArgs] as const
}

export function getApiV1DatabasePkTableMetadataExtraIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkTableMetadataExtraIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkTableMetadataExtraIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .table_metadata.extra.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkTableMetadataExtraIndex<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkTableMetadataExtraIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getApiV1DatabasePkTableMetadataExtraIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatabasePkTablesIndexQueryKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/tables/', params, keyArgs] as const
}

export function getApiV1DatabasePkTablesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['tables']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatabasePkTablesIndexQueryKey>
  >({
    queryKey: getApiV1DatabasePkTablesIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .database(params)
        .tables.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatabasePkTablesIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatabasePkTablesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.database>['tables']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatabasePkTablesIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatabasePkUploadIndexMutationKey() {
  return ['api', '/api/v1/database/{pk}/upload/', 'POST'] as const
}

export function getPostApiV1DatabasePkUploadIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabasePkUploadIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database(params).upload.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabasePkUploadIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['upload']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['upload']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabasePkUploadIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatabasePkValidateSqlIndexMutationKey() {
  return ['api', '/api/v1/database/{pk}/validate_sql/', 'POST'] as const
}

export function getPostApiV1DatabasePkValidateSqlIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.database>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatabasePkValidateSqlIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.database(params).validate_sql.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatabasePkValidateSqlIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.database>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['validate_sql']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatabasePkValidateSqlIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetIndexQueryKey(
  options?: Parameters<typeof client.api.v1.dataset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/', keyArgs] as const
}

export function getApiV1DatasetIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.dataset.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetIndexQueryKey>
  >({
    queryKey: getApiV1DatasetIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dataset.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatasetIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DatasetIndexMutationKey() {
  return ['api', '/api/v1/dataset/', 'POST'] as const
}

export function getPostApiV1DatasetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.dataset.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.dataset.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.dataset.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DatasetIndexMutationKey() {
  return ['api', '/api/v1/dataset/', 'DELETE'] as const
}

export function getDeleteApiV1DatasetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.dataset.delete>[0]
      options?: Parameters<typeof client.api.v1.dataset.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DatasetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.dataset.delete>[0]
            options?: Parameters<typeof client.api.v1.dataset.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DatasetIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetInfoQueryKey(
  options?: Parameters<typeof client.api.v1.dataset._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/_info', keyArgs] as const
}

export function getApiV1DatasetInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.dataset._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetInfoQueryKey>
  >({
    queryKey: getApiV1DatasetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dataset._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dataset._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatasetInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DatasetDistinctColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.dataset.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/distinct/{column_name}', params, keyArgs] as const
}

export function getApiV1DatasetDistinctColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset.distinct>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetDistinctColumnNameQueryKey>
  >({
    queryKey: getApiV1DatasetDistinctColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dataset
        .distinct(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset.distinct>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetDistinctColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset.distinct>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetDistinctColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatasetDuplicateMutationKey() {
  return ['api', '/api/v1/dataset/duplicate', 'POST'] as const
}

export function getPostApiV1DatasetDuplicateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.duplicate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.duplicate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.dataset.duplicate.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.duplicate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetDuplicateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset.duplicate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetDuplicate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.duplicate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset.duplicate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.dataset.duplicate.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.duplicate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetDuplicateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetExportIndexQueryKey(
  options?: Parameters<typeof client.api.v1.dataset.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/export/', keyArgs] as const
}

export function getApiV1DatasetExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.dataset.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetExportIndexQueryKey>
  >({
    queryKey: getApiV1DatasetExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dataset.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetExportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dataset.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatasetExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1DatasetGetOrCreateIndexMutationKey() {
  return ['api', '/api/v1/dataset/get_or_create/', 'POST'] as const
}

export function getPostApiV1DatasetGetOrCreateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.get_or_create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.get_or_create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.dataset.get_or_create.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.get_or_create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetGetOrCreateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset.get_or_create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetGetOrCreateIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.get_or_create.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset.get_or_create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.dataset.get_or_create.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.get_or_create.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetGetOrCreateIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatasetImportIndexMutationKey() {
  return ['api', '/api/v1/dataset/import/', 'POST'] as const
}

export function getPostApiV1DatasetImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.dataset.import.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.dataset.import.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.import.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetImportIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.dataset.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/related/{column_name}', params, keyArgs] as const
}

export function getApiV1DatasetRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1DatasetRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dataset
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatasetRelatedObjectsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.dataset.related_objects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/related_objects/', keyArgs] as const
}

export function getApiV1DatasetRelatedObjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.dataset.related_objects.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetRelatedObjectsIndexQueryKey>
  >({
    queryKey: getApiV1DatasetRelatedObjectsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.dataset.related_objects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetRelatedObjectsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetRelatedObjectsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.dataset.related_objects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetRelatedObjectsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1DatasetWarmUpCacheMutationKey() {
  return ['api', '/api/v1/dataset/warm_up_cache', 'PUT'] as const
}

export function getPutApiV1DatasetWarmUpCacheMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.warm_up_cache.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.warm_up_cache.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[0]
      options?: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DatasetWarmUpCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset.warm_up_cache.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DatasetWarmUpCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.warm_up_cache.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.dataset.warm_up_cache.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[0]
            options?: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DatasetWarmUpCacheMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetIdOrUuidQueryKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/{id_or_uuid}', params, keyArgs] as const
}

export function getApiV1DatasetIdOrUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetIdOrUuidQueryKey>
  >({
    queryKey: getApiV1DatasetIdOrUuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetIdOrUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetIdOrUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetIdOrUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatasetIdOrUuidRelatedObjectsQueryKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{id_or_uuid}/related_objects', params] as const
}

export function getApiV1DatasetIdOrUuidRelatedObjectsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetIdOrUuidRelatedObjectsQueryKey>
  >({
    queryKey: getApiV1DatasetIdOrUuidRelatedObjectsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .related_objects.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetIdOrUuidRelatedObjects<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetIdOrUuidRelatedObjectsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetIdOrUuidRelatedObjectsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1DatasetPkMutationKey() {
  return ['api', '/api/v1/dataset/{pk}', 'PUT'] as const
}

export function getPutApiV1DatasetPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DatasetPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DatasetPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DatasetPkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DatasetPkMutationKey() {
  return ['api', '/api/v1/dataset/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1DatasetPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DatasetPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DatasetPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DatasetPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1DatasetPkColumnColumnIdMutationKey() {
  return ['api', '/api/v1/dataset/{pk}/column/{column_id}', 'DELETE'] as const
}

export function getDeleteApiV1DatasetPkColumnColumnIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['column']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DatasetPkColumnColumnIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .column(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DatasetPkColumnColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dataset>['column']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DatasetPkColumnColumnIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetPkDrillInfoIndexQueryKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{pk}/drill_info/', params] as const
}

export function getApiV1DatasetPkDrillInfoIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetPkDrillInfoIndexQueryKey>
  >({
    queryKey: getApiV1DatasetPkDrillInfoIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .drill_info.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetPkDrillInfoIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetPkDrillInfoIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetPkDrillInfoIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiV1DatasetPkMetricMetricIdMutationKey() {
  return ['api', '/api/v1/dataset/{pk}/metric/{metric_id}', 'DELETE'] as const
}

export function getDeleteApiV1DatasetPkMetricMetricIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['metric']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1DatasetPkMetricMetricIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .metric(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1DatasetPkMetricMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dataset>['metric']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1DatasetPkMetricMetricIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatasetPkPartitionMappingPreviewIndexMutationKey() {
  return ['api', '/api/v1/dataset/{pk}/partition_mapping/preview/', 'POST'] as const
}

export function getPostApiV1DatasetPkPartitionMappingPreviewIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetPkPartitionMappingPreviewIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .partition_mapping.preview.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetPkPartitionMappingPreviewIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetPkPartitionMappingPreviewIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1DatasetPkRefreshMutationKey() {
  return ['api', '/api/v1/dataset/{pk}/refresh', 'PUT'] as const
}

export function getPutApiV1DatasetPkRefreshMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1DatasetPkRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset(params).refresh.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1DatasetPkRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1DatasetPkRefreshMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetUuidStrActivityIndexQueryKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/{uuid_str}/activity/', params, keyArgs] as const
}

export function getApiV1DatasetUuidStrActivityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['activity']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetUuidStrActivityIndexQueryKey>
  >({
    queryKey: getApiV1DatasetUuidStrActivityIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .activity.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetUuidStrActivityIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetUuidStrActivityIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['activity']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetUuidStrActivityIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatasetUuidStrVersionsIndexQueryKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{uuid_str}/versions/', params] as const
}

export function getApiV1DatasetUuidStrVersionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetUuidStrVersionsIndexQueryKey>
  >({
    queryKey: getApiV1DatasetUuidStrVersionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetUuidStrVersionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetUuidStrVersionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetUuidStrVersionsIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatasetUuidStrVersionsVersionUuidStrIndexQueryKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
) {
  return [
    'api',
    '/api/v1/dataset/{uuid_str}/versions/{version_uuid_str}/',
    params,
    params2,
  ] as const
}

export function getApiV1DatasetUuidStrVersionsVersionUuidStrIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetUuidStrVersionsVersionUuidStrIndexQueryKey>
  >({
    queryKey: getApiV1DatasetUuidStrVersionsVersionUuidStrIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetUuidStrVersionsVersionUuidStrIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetUuidStrVersionsVersionUuidStrIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetUuidStrVersionsVersionUuidStrIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatasetUuidStrVersionsVersionUuidStrRestoreMutationKey() {
  return ['api', '/api/v1/dataset/{uuid_str}/versions/{version_uuid_str}/restore', 'POST'] as const
}

export function getPostApiV1DatasetUuidStrVersionsVersionUuidStrRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetUuidStrVersionsVersionUuidStrRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        .versions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetUuidStrVersionsVersionUuidStrRestoreMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatasetUuidPurgeMutationKey() {
  return ['api', '/api/v1/dataset/{uuid}/purge', 'POST'] as const
}

export function getPostApiV1DatasetUuidPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetUuidPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset(params).purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetUuidPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetUuidPurgeMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasetUuidPurgeImpactQueryKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{uuid}/purge-impact', params] as const
}

export function getApiV1DatasetUuidPurgeImpactQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasetUuidPurgeImpactQueryKey>
  >({
    queryKey: getApiV1DatasetUuidPurgeImpactQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .dataset(params)
        ['purge-impact'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasetUuidPurgeImpact<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasetUuidPurgeImpactQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasetUuidPurgeImpactQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatasetUuidRestoreMutationKey() {
  return ['api', '/api/v1/dataset/{uuid}/restore', 'POST'] as const
}

export function getPostApiV1DatasetUuidRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.dataset>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['restore']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasetUuidRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.dataset(params).restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasetUuidRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['restore']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.dataset>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['restore']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasetUuidRestoreMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1DatasourceIndexQueryKey(
  options?: Parameters<typeof client.api.v1.datasource.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/datasource/', keyArgs] as const
}

export function getApiV1DatasourceIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.datasource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.datasource.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.datasource.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.datasource.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasourceIndexQueryKey>
  >({
    queryKey: getApiV1DatasourceIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.datasource.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasourceIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.datasource.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.datasource.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.datasource.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasourceIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.datasource.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1DatasourceIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1DatasourceDatasourceTypeDatasourceIdQueryKey(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
) {
  return ['api', '/api/v1/datasource/{datasource_type}/{datasource_id}', params, params2] as const
}

export function getApiV1DatasourceDatasourceTypeDatasourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DatasourceDatasourceTypeDatasourceIdQueryKey>
  >({
    queryKey: getApiV1DatasourceDatasourceTypeDatasourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .datasource(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasourceDatasourceTypeDatasourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.datasource>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1DatasourceDatasourceTypeDatasourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasourceDatasourceTypeDatasourceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexQueryKey(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>['values']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/datasource/{datasource_type}/{datasource_id}/column/{column_name}/values/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>['values']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']
          >['values']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexQueryKey
    >
  >({
    queryKey: getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .datasource(params)(params2)
        .column(params3)
        .values.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']
        >['values']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']
        >['values']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.datasource>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']
                >['values']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>['values']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdCompatibleMutationKey() {
  return ['api', '/api/v1/datasource/{datasource_type}/{datasource_id}/compatible', 'POST'] as const
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdCompatibleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasourceDatasourceTypeDatasourceIdCompatibleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .datasource(params)(params2)
        .compatible.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasourceDatasourceTypeDatasourceIdCompatible<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.datasource>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1DatasourceDatasourceTypeDatasourceIdCompatibleMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdQueryMutationKey() {
  return ['api', '/api/v1/datasource/{datasource_type}/{datasource_id}/query', 'POST'] as const
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdQueryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DatasourceDatasourceTypeDatasourceIdQueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .datasource(params)(params2)
        .query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasourceDatasourceTypeDatasourceIdQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.datasource>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1DatasourceDatasourceTypeDatasourceIdQueryMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexMutationKey() {
  return [
    'api',
    '/api/v1/datasource/{datasource_type}/{datasource_id}/validate_expression/',
    'POST',
  ] as const
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .datasource(params)(params2)
        .validate_expression.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.datasource>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.api.v1.datasource>
                >['validate_expression']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1EmbeddedDashboardUuidQueryKey(
  params: Parameters<typeof client.api.v1.embedded_dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/embedded_dashboard/{uuid}', params, keyArgs] as const
}

export function getApiV1EmbeddedDashboardUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.embedded_dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmbeddedDashboardUuidQueryKey>
  >({
    queryKey: getApiV1EmbeddedDashboardUuidQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .embedded_dashboard(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1EmbeddedDashboardUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.embedded_dashboard>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1EmbeddedDashboardUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1EmbeddedDashboardUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ExploreIndexQueryKey(
  options?: Parameters<typeof client.api.v1.explore.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/explore/', keyArgs] as const
}

export function getApiV1ExploreIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.explore.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ExploreIndexQueryKey>
  >({
    queryKey: getApiV1ExploreIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.explore.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ExploreIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ExploreIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.explore.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ExploreIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ExploreFormDataMutationKey() {
  return ['api', '/api/v1/explore/form_data', 'POST'] as const
}

export function getPostApiV1ExploreFormDataMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.form_data.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.explore.form_data.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.explore.form_data.post>[0]
      options?: Parameters<typeof client.api.v1.explore.form_data.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExploreFormDataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.explore.form_data.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ExploreFormData<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.form_data.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.explore.form_data.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.explore.form_data.post>[0]
            options?: Parameters<typeof client.api.v1.explore.form_data.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ExploreFormDataMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ExploreFormDataKeyQueryKey(
  params: Parameters<typeof client.api.v1.explore.form_data>[0],
) {
  return ['api', '/api/v1/explore/form_data/{key}', params] as const
}

export function getApiV1ExploreFormDataKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ExploreFormDataKeyQueryKey>
  >({
    queryKey: getApiV1ExploreFormDataKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.explore
        .form_data(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ExploreFormDataKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ExploreFormDataKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ExploreFormDataKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ExploreFormDataKeyMutationKey() {
  return ['api', '/api/v1/explore/form_data/{key}', 'PUT'] as const
}

export function getPutApiV1ExploreFormDataKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.explore.form_data>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ExploreFormDataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.explore.form_data(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ExploreFormDataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ExploreFormDataKeyMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ExploreFormDataKeyMutationKey() {
  return ['api', '/api/v1/explore/form_data/{key}', 'DELETE'] as const
}

export function getDeleteApiV1ExploreFormDataKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.explore.form_data>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ExploreFormDataKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.explore.form_data(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ExploreFormDataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ExploreFormDataKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ExplorePermalinkMutationKey() {
  return ['api', '/api/v1/explore/permalink', 'POST'] as const
}

export function getPostApiV1ExplorePermalinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.permalink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.explore.permalink.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.explore.permalink.post>[0]
      options?: Parameters<typeof client.api.v1.explore.permalink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExplorePermalinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.explore.permalink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ExplorePermalink<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.permalink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.explore.permalink.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.explore.permalink.post>[0]
            options?: Parameters<typeof client.api.v1.explore.permalink.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ExplorePermalinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ExplorePermalinkKeyQueryKey(
  params: Parameters<typeof client.api.v1.explore.permalink>[0],
) {
  return ['api', '/api/v1/explore/permalink/{key}', params] as const
}

export function getApiV1ExplorePermalinkKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.permalink>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.explore.permalink>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ExplorePermalinkKeyQueryKey>
  >({
    queryKey: getApiV1ExplorePermalinkKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.explore
        .permalink(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ExplorePermalinkKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.explore.permalink>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ExplorePermalinkKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.explore.permalink>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ExplorePermalinkKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1LogIndexQueryKey(options?: Parameters<typeof client.api.v1.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log/', keyArgs] as const
}

export function getApiV1LogIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.log.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogIndexQueryKey>
  >({
    queryKey: getApiV1LogIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LogIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LogIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1LogIndexMutationKey() {
  return ['api', '/api/v1/log/', 'POST'] as const
}

export function getPostApiV1LogIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.log.post>[0]
      options?: Parameters<typeof client.api.v1.log.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1LogIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.log.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1LogIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.log.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.log.post>[0]
            options?: Parameters<typeof client.api.v1.log.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1LogIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1LogRecentActivityIndexQueryKey(
  options?: Parameters<typeof client.api.v1.log.recent_activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log/recent_activity/', keyArgs] as const
}

export function getApiV1LogRecentActivityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.log.recent_activity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogRecentActivityIndexQueryKey>
  >({
    queryKey: getApiV1LogRecentActivityIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.log.recent_activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LogRecentActivityIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogRecentActivityIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.log.recent_activity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LogRecentActivityIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1LogPkQueryKey(
  params: Parameters<typeof client.api.v1.log>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.log>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log/{pk}', params, keyArgs] as const
}

export function getApiV1LogPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.log>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.log>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1LogPkQueryKey>
  >({
    queryKey: getApiV1LogPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .log(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1LogPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.v1.log>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1LogPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.log>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1LogPkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiV1MeIndexQueryKey() {
  return ['api', '/api/v1/me/'] as const
}

export function getApiV1MeIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MeIndexQueryKey>
  >({
    queryKey: getApiV1MeIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.me.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1MeIndexMutationKey() {
  return ['api', '/api/v1/me/', 'PUT'] as const
}

export function getPutApiV1MeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.me.put>[0]
      options?: Parameters<typeof client.api.v1.me.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1MeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.me.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1MeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.me.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.me.put>[0]
            options?: Parameters<typeof client.api.v1.me.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1MeIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1MeApiKeyScopesIndexQueryKey() {
  return ['api', '/api/v1/me/api_key_scopes/'] as const
}

export function getApiV1MeApiKeyScopesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.me.api_key_scopes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MeApiKeyScopesIndexQueryKey>
  >({
    queryKey: getApiV1MeApiKeyScopesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.me.api_key_scopes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MeApiKeyScopesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MeApiKeyScopesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.me.api_key_scopes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MeApiKeyScopesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1MeRolesIndexQueryKey() {
  return ['api', '/api/v1/me/roles/'] as const
}

export function getApiV1MeRolesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.me.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MeRolesIndexQueryKey>
  >({
    queryKey: getApiV1MeRolesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.me.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MeRolesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MeRolesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.me.roles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MeRolesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1MenuIndexQueryKey() {
  return ['api', '/api/v1/menu/'] as const
}

export function getApiV1MenuIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.menu.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.menu.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1MenuIndexQueryKey>
  >({
    queryKey: getApiV1MenuIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.menu.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1MenuIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.menu.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1MenuIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.menu.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1MenuIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1QueryIndexQueryKey(
  options?: Parameters<typeof client.api.v1.query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/', keyArgs] as const
}

export function getApiV1QueryIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.query.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueryIndexQueryKey>
  >({
    queryKey: getApiV1QueryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QueryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.query.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueryIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.query.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QueryIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1QueryDistinctColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/distinct/{column_name}', params, keyArgs] as const
}

export function getApiV1QueryDistinctColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query.distinct>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueryDistinctColumnNameQueryKey>
  >({
    queryKey: getApiV1QueryDistinctColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.query
        .distinct(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.query.distinct>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueryDistinctColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.query.distinct>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1QueryDistinctColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1QueryRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.query.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/related/{column_name}', params, keyArgs] as const
}

export function getApiV1QueryRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueryRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1QueryRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.query
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.query.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueryRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.query.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1QueryRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1QueryStopMutationKey() {
  return ['api', '/api/v1/query/stop', 'POST'] as const
}

export function getPostApiV1QueryStopMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.query.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.query.stop.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.query.stop.post>[0]
      options?: Parameters<typeof client.api.v1.query.stop.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1QueryStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.query.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1QueryStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.query.stop.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.query.stop.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.query.stop.post>[0]
            options?: Parameters<typeof client.api.v1.query.stop.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1QueryStopMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1QueryUpdatedSinceQueryKey(
  options?: Parameters<typeof client.api.v1.query.updated_since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/updated_since', keyArgs] as const
}

export function getApiV1QueryUpdatedSinceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.query.updated_since.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueryUpdatedSinceQueryKey>
  >({
    queryKey: getApiV1QueryUpdatedSinceQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.query.updated_since.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QueryUpdatedSince<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueryUpdatedSinceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.query.updated_since.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QueryUpdatedSinceQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1QueryPkQueryKey(
  params: Parameters<typeof client.api.v1.query>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/{pk}', params, keyArgs] as const
}

export function getApiV1QueryPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueryPkQueryKey>
  >({
    queryKey: getApiV1QueryPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .query(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1QueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.query>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1QueryPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.query>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1QueryPkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ReportIndexQueryKey(
  options?: Parameters<typeof client.api.v1.report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/', keyArgs] as const
}

export function getApiV1ReportIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.report.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportIndexQueryKey>
  >({
    queryKey: getApiV1ReportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.report.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.report.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ReportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ReportIndexMutationKey() {
  return ['api', '/api/v1/report/', 'POST'] as const
}

export function getPostApiV1ReportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.report.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.report.post>[0]
      options?: Parameters<typeof client.api.v1.report.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.report.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.report.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.report.post>[0]
            options?: Parameters<typeof client.api.v1.report.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ReportIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ReportIndexMutationKey() {
  return ['api', '/api/v1/report/', 'DELETE'] as const
}

export function getDeleteApiV1ReportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.report.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.report.delete>[0]
      options?: Parameters<typeof client.api.v1.report.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ReportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.report.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.report.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.report.delete>[0]
            options?: Parameters<typeof client.api.v1.report.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ReportIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ReportInfoQueryKey(
  options?: Parameters<typeof client.api.v1.report._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/_info', keyArgs] as const
}

export function getApiV1ReportInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.report._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.report._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportInfoQueryKey>
  >({
    queryKey: getApiV1ReportInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.report._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.report._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.report._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ReportInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ReportConfigurationIndexQueryKey() {
  return ['api', '/api/v1/report/configuration/'] as const
}

export function getApiV1ReportConfigurationIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.report.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportConfigurationIndexQueryKey>
  >({
    queryKey: getApiV1ReportConfigurationIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.report.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportConfigurationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportConfigurationIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.report.configuration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ReportConfigurationIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1ReportConfigurationIndexMutationKey() {
  return ['api', '/api/v1/report/configuration/', 'PUT'] as const
}

export function getPutApiV1ReportConfigurationIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.configuration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.report.configuration.put>[0]
      options?: Parameters<typeof client.api.v1.report.configuration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ReportConfigurationIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.report.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ReportConfigurationIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.report.configuration.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.report.configuration.put>[0]
            options?: Parameters<typeof client.api.v1.report.configuration.put>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ReportConfigurationIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ReportRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.report.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/related/{column_name}', params, keyArgs] as const
}

export function getApiV1ReportRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1ReportRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.report
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.report.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.report.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ReportRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ReportSlackChannelsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.report.slack_channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/slack_channels/', keyArgs] as const
}

export function getApiV1ReportSlackChannelsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.report.slack_channels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportSlackChannelsIndexQueryKey>
  >({
    queryKey: getApiV1ReportSlackChannelsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.report.slack_channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportSlackChannelsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportSlackChannelsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.report.slack_channels.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ReportSlackChannelsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1ReportSubscribeMutationKey() {
  return ['api', '/api/v1/report/subscribe', 'POST'] as const
}

export function getPostApiV1ReportSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.report.subscribe.post>[0]
      options?: Parameters<typeof client.api.v1.report.subscribe.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.report.subscribe.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ReportSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.subscribe.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.report.subscribe.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.report.subscribe.post>[0]
            options?: Parameters<typeof client.api.v1.report.subscribe.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ReportSubscribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ReportTeamsDestinationsIndexQueryKey() {
  return ['api', '/api/v1/report/teams_destinations/'] as const
}

export function getApiV1ReportTeamsDestinationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.report.teams_destinations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportTeamsDestinationsIndexQueryKey>
  >({
    queryKey: getApiV1ReportTeamsDestinationsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.report.teams_destinations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportTeamsDestinationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportTeamsDestinationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.report.teams_destinations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ReportTeamsDestinationsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ReportPkQueryKey(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/{pk}', params, keyArgs] as const
}

export function getApiV1ReportPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportPkQueryKey>
  >({
    queryKey: getApiV1ReportPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .report(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.report>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.report>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ReportPkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1ReportPkMutationKey() {
  return ['api', '/api/v1/report/{pk}', 'PUT'] as const
}

export function getPutApiV1ReportPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.report>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.report>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.report>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ReportPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.report(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ReportPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.report>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.report>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.report>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ReportPkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ReportPkMutationKey() {
  return ['api', '/api/v1/report/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1ReportPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.report>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ReportPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.report(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ReportPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.report>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ReportPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1ReportPkExecuteMutationKey() {
  return ['api', '/api/v1/report/{pk}/execute', 'POST'] as const
}

export function getPostApiV1ReportPkExecuteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.report>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ReportPkExecuteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.report(params).execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ReportPkExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.report>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['execute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ReportPkExecuteMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ReportPkLogIndexQueryKey(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report>['log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/{pk}/log/', params, keyArgs] as const
}

export function getApiV1ReportPkLogIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report>['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportPkLogIndexQueryKey>
  >({
    queryKey: getApiV1ReportPkLogIndexQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .report(params)
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportPkLogIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.report>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportPkLogIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.report>['log']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ReportPkLogIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ReportPkLogLogIdQueryKey(
  params: Parameters<typeof client.api.v1.report>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.report>['log']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/{pk}/log/{log_id}', params, params2, keyArgs] as const
}

export function getApiV1ReportPkLogLogIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.report>['log']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ReportPkLogLogIdQueryKey>
  >({
    queryKey: getApiV1ReportPkLogLogIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .report(params)
        .log(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ReportPkLogLogId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.report>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.report>['log']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ReportPkLogLogIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ReportPkLogLogIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1RowlevelsecurityIndexQueryKey(
  options?: Parameters<typeof client.api.v1.rowlevelsecurity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/', keyArgs] as const
}

export function getApiV1RowlevelsecurityIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.rowlevelsecurity.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RowlevelsecurityIndexQueryKey>
  >({
    queryKey: getApiV1RowlevelsecurityIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.rowlevelsecurity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1RowlevelsecurityIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RowlevelsecurityIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.rowlevelsecurity.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1RowlevelsecurityIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1RowlevelsecurityIndexMutationKey() {
  return ['api', '/api/v1/rowlevelsecurity/', 'POST'] as const
}

export function getPostApiV1RowlevelsecurityIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.rowlevelsecurity.post>[0]
      options?: Parameters<typeof client.api.v1.rowlevelsecurity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1RowlevelsecurityIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rowlevelsecurity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1RowlevelsecurityIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.rowlevelsecurity.post>[0]
            options?: Parameters<typeof client.api.v1.rowlevelsecurity.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1RowlevelsecurityIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1RowlevelsecurityIndexMutationKey() {
  return ['api', '/api/v1/rowlevelsecurity/', 'DELETE'] as const
}

export function getDeleteApiV1RowlevelsecurityIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[0]
      options?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RowlevelsecurityIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rowlevelsecurity.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1RowlevelsecurityIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[0]
            options?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1RowlevelsecurityIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1RowlevelsecurityInfoQueryKey(
  options?: Parameters<typeof client.api.v1.rowlevelsecurity._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/_info', keyArgs] as const
}

export function getApiV1RowlevelsecurityInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.rowlevelsecurity._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RowlevelsecurityInfoQueryKey>
  >({
    queryKey: getApiV1RowlevelsecurityInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.rowlevelsecurity._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1RowlevelsecurityInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RowlevelsecurityInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.rowlevelsecurity._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1RowlevelsecurityInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1RowlevelsecurityRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.rowlevelsecurity.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/related/{column_name}', params, keyArgs] as const
}

export function getApiV1RowlevelsecurityRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RowlevelsecurityRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1RowlevelsecurityRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.rowlevelsecurity
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1RowlevelsecurityRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.rowlevelsecurity.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RowlevelsecurityRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1RowlevelsecurityRelatedColumnNameQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getApiV1RowlevelsecurityPkQueryKey(
  params: Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/{pk}', params, keyArgs] as const
}

export function getApiV1RowlevelsecurityPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1RowlevelsecurityPkQueryKey>
  >({
    queryKey: getApiV1RowlevelsecurityPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .rowlevelsecurity(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1RowlevelsecurityPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1RowlevelsecurityPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1RowlevelsecurityPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1RowlevelsecurityPkMutationKey() {
  return ['api', '/api/v1/rowlevelsecurity/{pk}', 'PUT'] as const
}

export function getPutApiV1RowlevelsecurityPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.rowlevelsecurity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1RowlevelsecurityPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rowlevelsecurity(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1RowlevelsecurityPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1RowlevelsecurityPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1RowlevelsecurityPkMutationKey() {
  return ['api', '/api/v1/rowlevelsecurity/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1RowlevelsecurityPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.rowlevelsecurity>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1RowlevelsecurityPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.rowlevelsecurity(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1RowlevelsecurityPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1RowlevelsecurityPkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SavedQueryIndexQueryKey(
  options?: Parameters<typeof client.api.v1.saved_query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/', keyArgs] as const
}

export function getApiV1SavedQueryIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.saved_query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.saved_query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SavedQueryIndexQueryKey>
  >({
    queryKey: getApiV1SavedQueryIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.saved_query.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SavedQueryIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.saved_query.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.saved_query.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SavedQueryIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.saved_query.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SavedQueryIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SavedQueryIndexMutationKey() {
  return ['api', '/api/v1/saved_query/', 'POST'] as const
}

export function getPostApiV1SavedQueryIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.saved_query.post>[0]
      options?: Parameters<typeof client.api.v1.saved_query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SavedQueryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.saved_query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.saved_query.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.saved_query.post>[0]
            options?: Parameters<typeof client.api.v1.saved_query.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SavedQueryIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SavedQueryIndexMutationKey() {
  return ['api', '/api/v1/saved_query/', 'DELETE'] as const
}

export function getDeleteApiV1SavedQueryIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.saved_query.delete>[0]
      options?: Parameters<typeof client.api.v1.saved_query.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SavedQueryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.saved_query.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.saved_query.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.saved_query.delete>[0]
            options?: Parameters<typeof client.api.v1.saved_query.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SavedQueryIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SavedQueryInfoQueryKey(
  options?: Parameters<typeof client.api.v1.saved_query._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/_info', keyArgs] as const
}

export function getApiV1SavedQueryInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.saved_query._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SavedQueryInfoQueryKey>
  >({
    queryKey: getApiV1SavedQueryInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.saved_query._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SavedQueryInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SavedQueryInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.saved_query._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SavedQueryInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SavedQueryDistinctColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.saved_query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/distinct/{column_name}', params, keyArgs] as const
}

export function getApiV1SavedQueryDistinctColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SavedQueryDistinctColumnNameQueryKey>
  >({
    queryKey: getApiV1SavedQueryDistinctColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.saved_query
        .distinct(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SavedQueryDistinctColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.saved_query.distinct>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SavedQueryDistinctColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SavedQueryDistinctColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SavedQueryExportIndexQueryKey(
  options?: Parameters<typeof client.api.v1.saved_query.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/export/', keyArgs] as const
}

export function getApiV1SavedQueryExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.saved_query.export.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SavedQueryExportIndexQueryKey>
  >({
    queryKey: getApiV1SavedQueryExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.saved_query.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SavedQueryExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SavedQueryExportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.saved_query.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SavedQueryExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SavedQueryImportIndexMutationKey() {
  return ['api', '/api/v1/saved_query/import/', 'POST'] as const
}

export function getPostApiV1SavedQueryImportIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.saved_query.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query.import.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.saved_query.import.post>[0]
      options?: Parameters<typeof client.api.v1.saved_query.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SavedQueryImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.saved_query.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SavedQueryImportIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.saved_query.import.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.saved_query.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.saved_query.import.post>[0]
            options?: Parameters<typeof client.api.v1.saved_query.import.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SavedQueryImportIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SavedQueryRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.saved_query.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/related/{column_name}', params, keyArgs] as const
}

export function getApiV1SavedQueryRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SavedQueryRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1SavedQueryRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.saved_query
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SavedQueryRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.saved_query.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SavedQueryRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SavedQueryRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SavedQueryPkQueryKey(
  params: Parameters<typeof client.api.v1.saved_query>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/{pk}', params, keyArgs] as const
}

export function getApiV1SavedQueryPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SavedQueryPkQueryKey>
  >({
    queryKey: getApiV1SavedQueryPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .saved_query(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SavedQueryPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.saved_query>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SavedQueryPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SavedQueryPkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1SavedQueryPkMutationKey() {
  return ['api', '/api/v1/saved_query/{pk}', 'PUT'] as const
}

export function getPutApiV1SavedQueryPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.saved_query>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SavedQueryPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.saved_query(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.saved_query>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SavedQueryPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SavedQueryPkMutationKey() {
  return ['api', '/api/v1/saved_query/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SavedQueryPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.saved_query>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SavedQueryPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.saved_query(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.saved_query>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SavedQueryPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityCsrfTokenIndexQueryKey() {
  return ['api', '/api/v1/security/csrf_token/'] as const
}

export function getApiV1SecurityCsrfTokenIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.csrf_token.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityCsrfTokenIndexQueryKey>
  >({
    queryKey: getApiV1SecurityCsrfTokenIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.csrf_token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityCsrfTokenIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityCsrfTokenIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.csrf_token.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityCsrfTokenIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SecurityGroupsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/groups/', keyArgs] as const
}

export function getApiV1SecurityGroupsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.security.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityGroupsIndexQueryKey>
  >({
    queryKey: getApiV1SecurityGroupsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityGroupsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.groups.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityGroupsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.groups.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityGroupsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SecurityGroupsIndexMutationKey() {
  return ['api', '/api/v1/security/groups/', 'POST'] as const
}

export function getPostApiV1SecurityGroupsIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.groups.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.security.groups.post>[0]
      options?: Parameters<typeof client.api.v1.security.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityGroupsIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityGroupsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.groups.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.security.groups.post>[0]
            options?: Parameters<typeof client.api.v1.security.groups.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityGroupsIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityGroupsInfoQueryKey(
  options?: Parameters<typeof client.api.v1.security.groups._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/groups/_info', keyArgs] as const
}

export function getApiV1SecurityGroupsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.groups._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityGroupsInfoQueryKey>
  >({
    queryKey: getApiV1SecurityGroupsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.groups._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityGroupsInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityGroupsInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.groups._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityGroupsInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SecurityGroupsPkQueryKey(
  params: Parameters<typeof client.api.v1.security.groups>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/groups/{pk}', params, keyArgs] as const
}

export function getApiV1SecurityGroupsPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.groups>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityGroupsPkQueryKey>
  >({
    queryKey: getApiV1SecurityGroupsPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityGroupsPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.groups>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityGroupsPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityGroupsPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1SecurityGroupsPkMutationKey() {
  return ['api', '/api/v1/security/groups/{pk}', 'PUT'] as const
}

export function getPutApiV1SecurityGroupsPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecurityGroupsPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SecurityGroupsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SecurityGroupsPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SecurityGroupsPkMutationKey() {
  return ['api', '/api/v1/security/groups/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SecurityGroupsPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecurityGroupsPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SecurityGroupsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.groups>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SecurityGroupsPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SecurityGuestTokenIndexMutationKey() {
  return ['api', '/api/v1/security/guest_token/', 'POST'] as const
}

export function getPostApiV1SecurityGuestTokenIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.guest_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.guest_token.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.security.guest_token.post>[0]
      options?: Parameters<typeof client.api.v1.security.guest_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityGuestTokenIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.guest_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityGuestTokenIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.guest_token.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.guest_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.security.guest_token.post>[0]
            options?: Parameters<typeof client.api.v1.security.guest_token.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityGuestTokenIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SecurityLoginMutationKey() {
  return ['api', '/api/v1/security/login', 'POST'] as const
}

export function getPostApiV1SecurityLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.security.login.post>[0]
      options?: Parameters<typeof client.api.v1.security.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.login.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.security.login.post>[0]
            options?: Parameters<typeof client.api.v1.security.login.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityLoginMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SecurityPasswordRecoveryIndexMutationKey() {
  return ['api', '/api/v1/security/password_recovery/', 'POST'] as const
}

export function getPostApiV1SecurityPasswordRecoveryIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.password_recovery.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.password_recovery.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.security.password_recovery.post>[0]
      options?: Parameters<typeof client.api.v1.security.password_recovery.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityPasswordRecoveryIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.password_recovery.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityPasswordRecoveryIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.password_recovery.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.password_recovery.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.security.password_recovery.post>[0]
            options?: Parameters<typeof client.api.v1.security.password_recovery.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityPasswordRecoveryIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SecurityPasswordRecoveryResetIndexMutationKey() {
  return ['api', '/api/v1/security/password_recovery/reset/', 'POST'] as const
}

export function getPostApiV1SecurityPasswordRecoveryResetIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.password_recovery.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.password_recovery.reset.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[0]
      options?: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityPasswordRecoveryResetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.password_recovery.reset.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityPasswordRecoveryResetIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.password_recovery.reset.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.password_recovery.reset.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[0]
            options?: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityPasswordRecoveryResetIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityPermissionsResourcesIndexQueryKey(
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions-resources/', keyArgs] as const
}

export function getApiV1SecurityPermissionsResourcesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityPermissionsResourcesIndexQueryKey>
  >({
    queryKey: getApiV1SecurityPermissionsResourcesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security['permissions-resources'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityPermissionsResourcesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityPermissionsResourcesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityPermissionsResourcesIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1SecurityPermissionsResourcesIndexMutationKey() {
  return ['api', '/api/v1/security/permissions-resources/', 'POST'] as const
}

export function getPostApiV1SecurityPermissionsResourcesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[0]
      options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityPermissionsResourcesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security['permissions-resources'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityPermissionsResourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1.security)['permissions-resources']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityPermissionsResourcesIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityPermissionsResourcesInfoQueryKey(
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions-resources/_info', keyArgs] as const
}

export function getApiV1SecurityPermissionsResourcesInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityPermissionsResourcesInfoQueryKey>
  >({
    queryKey: getApiV1SecurityPermissionsResourcesInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security['permissions-resources']._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityPermissionsResourcesInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityPermissionsResourcesInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.api.v1.security)['permissions-resources']['_info']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityPermissionsResourcesInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SecurityPermissionsResourcesPkQueryKey(
  params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions-resources/{pk}', params, keyArgs] as const
}

export function getApiV1SecurityPermissionsResourcesPkQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityPermissionsResourcesPkQueryKey>
  >({
    queryKey: getApiV1SecurityPermissionsResourcesPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security['permissions-resources'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityPermissionsResourcesPk<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityPermissionsResourcesPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityPermissionsResourcesPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1SecurityPermissionsResourcesPkMutationKey() {
  return ['api', '/api/v1/security/permissions-resources/{pk}', 'PUT'] as const
}

export function getPutApiV1SecurityPermissionsResourcesPkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecurityPermissionsResourcesPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security['permissions-resources'](params).put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SecurityPermissionsResourcesPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SecurityPermissionsResourcesPkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SecurityPermissionsResourcesPkMutationKey() {
  return ['api', '/api/v1/security/permissions-resources/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SecurityPermissionsResourcesPkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecurityPermissionsResourcesPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security['permissions-resources'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SecurityPermissionsResourcesPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SecurityPermissionsResourcesPkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityPermissionsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions/', keyArgs] as const
}

export function getApiV1SecurityPermissionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.permissions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityPermissionsIndexQueryKey>
  >({
    queryKey: getApiV1SecurityPermissionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.permissions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityPermissionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityPermissionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.permissions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityPermissionsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SecurityPermissionsInfoQueryKey(
  options?: Parameters<typeof client.api.v1.security.permissions._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions/_info', keyArgs] as const
}

export function getApiV1SecurityPermissionsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.permissions._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityPermissionsInfoQueryKey>
  >({
    queryKey: getApiV1SecurityPermissionsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.permissions._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityPermissionsInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityPermissionsInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.permissions._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityPermissionsInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SecurityPermissionsPkQueryKey(
  params: Parameters<typeof client.api.v1.security.permissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.permissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions/{pk}', params, keyArgs] as const
}

export function getApiV1SecurityPermissionsPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.permissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.permissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityPermissionsPkQueryKey>
  >({
    queryKey: getApiV1SecurityPermissionsPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .permissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityPermissionsPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.permissions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityPermissionsPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.permissions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityPermissionsPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1SecurityRefreshMutationKey() {
  return ['api', '/api/v1/security/refresh', 'POST'] as const
}

export function getPostApiV1SecurityRefreshMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.security.refresh.post>[0]
      options?: Parameters<typeof client.api.v1.security.refresh.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityRefreshMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.refresh.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.refresh.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.security.refresh.post>[0]
            options?: Parameters<typeof client.api.v1.security.refresh.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityRefreshMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityResourcesIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/resources/', keyArgs] as const
}

export function getApiV1SecurityResourcesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.resources.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.security.resources.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityResourcesIndexQueryKey>
  >({
    queryKey: getApiV1SecurityResourcesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.resources.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityResourcesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.resources.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityResourcesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.resources.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityResourcesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SecurityResourcesIndexMutationKey() {
  return ['api', '/api/v1/security/resources/', 'POST'] as const
}

export function getPostApiV1SecurityResourcesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.resources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.security.resources.post>[0]
      options?: Parameters<typeof client.api.v1.security.resources.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityResourcesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.resources.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityResourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.resources.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.resources.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.security.resources.post>[0]
            options?: Parameters<typeof client.api.v1.security.resources.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityResourcesIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityResourcesInfoQueryKey(
  options?: Parameters<typeof client.api.v1.security.resources._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/resources/_info', keyArgs] as const
}

export function getApiV1SecurityResourcesInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.resources._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityResourcesInfoQueryKey>
  >({
    queryKey: getApiV1SecurityResourcesInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.resources._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityResourcesInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityResourcesInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.resources._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityResourcesInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SecurityResourcesPkQueryKey(
  params: Parameters<typeof client.api.v1.security.resources>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/resources/{pk}', params, keyArgs] as const
}

export function getApiV1SecurityResourcesPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.resources>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityResourcesPkQueryKey>
  >({
    queryKey: getApiV1SecurityResourcesPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .resources(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityResourcesPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.resources>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityResourcesPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityResourcesPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1SecurityResourcesPkMutationKey() {
  return ['api', '/api/v1/security/resources/{pk}', 'PUT'] as const
}

export function getPutApiV1SecurityResourcesPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecurityResourcesPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.resources(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SecurityResourcesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SecurityResourcesPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SecurityResourcesPkMutationKey() {
  return ['api', '/api/v1/security/resources/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SecurityResourcesPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.resources>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecurityResourcesPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.resources(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SecurityResourcesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.resources>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SecurityResourcesPkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityRolesIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/', keyArgs] as const
}

export function getApiV1SecurityRolesIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.security.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityRolesIndexQueryKey>
  >({
    queryKey: getApiV1SecurityRolesIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityRolesIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.roles.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.roles.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.roles.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityRolesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.roles.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityRolesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SecurityRolesIndexMutationKey() {
  return ['api', '/api/v1/security/roles/', 'POST'] as const
}

export function getPostApiV1SecurityRolesIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.security.roles.post>[0]
      options?: Parameters<typeof client.api.v1.security.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityRolesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.roles.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.security.roles.post>[0]
            options?: Parameters<typeof client.api.v1.security.roles.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityRolesIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityRolesInfoQueryKey(
  options?: Parameters<typeof client.api.v1.security.roles._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/_info', keyArgs] as const
}

export function getApiV1SecurityRolesInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.roles._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityRolesInfoQueryKey>
  >({
    queryKey: getApiV1SecurityRolesInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.roles._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityRolesInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityRolesInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.roles._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityRolesInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SecurityRolesSearchIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.roles.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/search/', keyArgs] as const
}

export function getApiV1SecurityRolesSearchIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.roles.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityRolesSearchIndexQueryKey>
  >({
    queryKey: getApiV1SecurityRolesSearchIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.roles.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityRolesSearchIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityRolesSearchIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.roles.search.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityRolesSearchIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SecurityRolesPkQueryKey(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/{pk}', params, keyArgs] as const
}

export function getApiV1SecurityRolesPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityRolesPkQueryKey>
  >({
    queryKey: getApiV1SecurityRolesPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityRolesPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.roles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityRolesPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityRolesPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1SecurityRolesPkMutationKey() {
  return ['api', '/api/v1/security/roles/{pk}', 'PUT'] as const
}

export function getPutApiV1SecurityRolesPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecurityRolesPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SecurityRolesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SecurityRolesPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SecurityRolesPkMutationKey() {
  return ['api', '/api/v1/security/roles/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SecurityRolesPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecurityRolesPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.roles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SecurityRolesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SecurityRolesPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1SecurityRolesRoleIdGroupsMutationKey() {
  return ['api', '/api/v1/security/roles/{role_id}/groups', 'PUT'] as const
}

export function getPutApiV1SecurityRolesRoleIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecurityRolesRoleIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.roles(params).groups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SecurityRolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.roles>['groups']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SecurityRolesRoleIdGroupsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SecurityRolesRoleIdPermissionsMutationKey() {
  return ['api', '/api/v1/security/roles/{role_id}/permissions', 'POST'] as const
}

export function getPostApiV1SecurityRolesRoleIdPermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.security.roles>['permissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityRolesRoleIdPermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security
        .roles(params)
        .permissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityRolesRoleIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.security.roles>['permissions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.roles>['permissions']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityRolesRoleIdPermissionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityRolesRoleIdPermissionsIndexQueryKey(
  params: Parameters<typeof client.api.v1.security.roles>[0],
) {
  return ['api', '/api/v1/security/roles/{role_id}/permissions/', params] as const
}

export function getApiV1SecurityRolesRoleIdPermissionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityRolesRoleIdPermissionsIndexQueryKey>
  >({
    queryKey: getApiV1SecurityRolesRoleIdPermissionsIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .roles(params)
        .permissions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityRolesRoleIdPermissionsIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.roles>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityRolesRoleIdPermissionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityRolesRoleIdPermissionsIndexQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1SecurityRolesRoleIdUsersMutationKey() {
  return ['api', '/api/v1/security/roles/{role_id}/users', 'PUT'] as const
}

export function getPutApiV1SecurityRolesRoleIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecurityRolesRoleIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.roles(params).users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SecurityRolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.roles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['users']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SecurityRolesRoleIdUsersMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecuritySubjectIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.subject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/subject/', keyArgs] as const
}

export function getApiV1SecuritySubjectIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.subject.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.security.subject.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecuritySubjectIndexQueryKey>
  >({
    queryKey: getApiV1SecuritySubjectIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.subject.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecuritySubjectIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.subject.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecuritySubjectIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.subject.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecuritySubjectIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SecuritySubjectInfoQueryKey(
  options?: Parameters<typeof client.api.v1.security.subject._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/subject/_info', keyArgs] as const
}

export function getApiV1SecuritySubjectInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.subject._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecuritySubjectInfoQueryKey>
  >({
    queryKey: getApiV1SecuritySubjectInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.subject._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecuritySubjectInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecuritySubjectInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.subject._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecuritySubjectInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SecuritySubjectPkQueryKey(
  params: Parameters<typeof client.api.v1.security.subject>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.subject>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/subject/{pk}', params, keyArgs] as const
}

export function getApiV1SecuritySubjectPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.subject>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.subject>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecuritySubjectPkQueryKey>
  >({
    queryKey: getApiV1SecuritySubjectPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .subject(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecuritySubjectPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.subject>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecuritySubjectPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.subject>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecuritySubjectPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SecurityUserRegistrationsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.user_registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/user_registrations/', keyArgs] as const
}

export function getApiV1SecurityUserRegistrationsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.user_registrations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityUserRegistrationsIndexQueryKey>
  >({
    queryKey: getApiV1SecurityUserRegistrationsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.user_registrations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityUserRegistrationsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityUserRegistrationsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.user_registrations.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityUserRegistrationsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SecurityUserRegistrationsInfoQueryKey(
  options?: Parameters<typeof client.api.v1.security.user_registrations._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/user_registrations/_info', keyArgs] as const
}

export function getApiV1SecurityUserRegistrationsInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.user_registrations._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityUserRegistrationsInfoQueryKey>
  >({
    queryKey: getApiV1SecurityUserRegistrationsInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.user_registrations._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityUserRegistrationsInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityUserRegistrationsInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.user_registrations._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityUserRegistrationsInfoQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SecurityUserRegistrationsPkQueryKey(
  params: Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/user_registrations/{pk}', params, keyArgs] as const
}

export function getApiV1SecurityUserRegistrationsPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityUserRegistrationsPkQueryKey>
  >({
    queryKey: getApiV1SecurityUserRegistrationsPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .user_registrations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityUserRegistrationsPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityUserRegistrationsPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityUserRegistrationsPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiV1SecurityUserRegistrationsPkMutationKey() {
  return ['api', '/api/v1/security/user_registrations/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SecurityUserRegistrationsPkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.user_registrations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.security.user_registrations>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecurityUserRegistrationsPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security
        .user_registrations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SecurityUserRegistrationsPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.security.user_registrations>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.user_registrations>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SecurityUserRegistrationsPkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityUsersIndexQueryKey(
  options?: Parameters<typeof client.api.v1.security.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/users/', keyArgs] as const
}

export function getApiV1SecurityUsersIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.security.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityUsersIndexQueryKey>
  >({
    queryKey: getApiV1SecurityUsersIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityUsersIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.users.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityUsersIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityUsersIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SecurityUsersIndexMutationKey() {
  return ['api', '/api/v1/security/users/', 'POST'] as const
}

export function getPostApiV1SecurityUsersIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.users.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.security.users.post>[0]
      options?: Parameters<typeof client.api.v1.security.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SecurityUsersIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SecurityUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.users.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.security.users.post>[0]
            options?: Parameters<typeof client.api.v1.security.users.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SecurityUsersIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SecurityUsersInfoQueryKey(
  options?: Parameters<typeof client.api.v1.security.users._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/users/_info', keyArgs] as const
}

export function getApiV1SecurityUsersInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.security.users._info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityUsersInfoQueryKey>
  >({
    queryKey: getApiV1SecurityUsersInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security.users._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityUsersInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityUsersInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.security.users._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SecurityUsersInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SecurityUsersPkQueryKey(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/users/{pk}', params, keyArgs] as const
}

export function getApiV1SecurityUsersPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SecurityUsersPkQueryKey>
  >({
    queryKey: getApiV1SecurityUsersPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.security
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SecurityUsersPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.security.users>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SecurityUsersPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.security.users>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SecurityUsersPkQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1SecurityUsersPkMutationKey() {
  return ['api', '/api/v1/security/users/{pk}', 'PUT'] as const
}

export function getPutApiV1SecurityUsersPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SecurityUsersPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SecurityUsersPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SecurityUsersPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SecurityUsersPkMutationKey() {
  return ['api', '/api/v1/security/users/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SecurityUsersPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecurityUsersPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SecurityUsersPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SecurityUsersPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SecurityUsersPkSessionsMutationKey() {
  return ['api', '/api/v1/security/users/{pk}/sessions', 'DELETE'] as const
}

export function getDeleteApiV1SecurityUsersPkSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.security.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SecurityUsersPkSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.security
        .users(params)
        .sessions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SecurityUsersPkSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.security.users>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.security.users>['sessions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.users>['sessions']['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SecurityUsersPkSessionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SemanticLayerIndexQueryKey() {
  return ['api', '/api/v1/semantic_layer/'] as const
}

export function getApiV1SemanticLayerIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.semantic_layer.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SemanticLayerIndexQueryKey>
  >({
    queryKey: getApiV1SemanticLayerIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.semantic_layer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SemanticLayerIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SemanticLayerIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.semantic_layer.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SemanticLayerIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SemanticLayerIndexMutationKey() {
  return ['api', '/api/v1/semantic_layer/', 'POST'] as const
}

export function getPostApiV1SemanticLayerIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.semantic_layer.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.semantic_layer.post>[0]
      options?: Parameters<typeof client.api.v1.semantic_layer.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SemanticLayerIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_layer.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SemanticLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_layer.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.semantic_layer.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.semantic_layer.post>[0]
            options?: Parameters<typeof client.api.v1.semantic_layer.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SemanticLayerIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SemanticLayerConnectionsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.semantic_layer.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/semantic_layer/connections/', keyArgs] as const
}

export function getApiV1SemanticLayerConnectionsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.semantic_layer.connections.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SemanticLayerConnectionsIndexQueryKey>
  >({
    queryKey: getApiV1SemanticLayerConnectionsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.semantic_layer.connections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SemanticLayerConnectionsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SemanticLayerConnectionsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.semantic_layer.connections.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SemanticLayerConnectionsIndexQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1SemanticLayerSchemaConfigurationMutationKey() {
  return ['api', '/api/v1/semantic_layer/schema/configuration', 'POST'] as const
}

export function getPostApiV1SemanticLayerSchemaConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.schema.configuration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.schema.configuration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[0]
      options?: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SemanticLayerSchemaConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_layer.schema.configuration.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SemanticLayerSchemaConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.schema.configuration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.semantic_layer.schema.configuration.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[0]
            options?: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SemanticLayerSchemaConfigurationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SemanticLayerTypesQueryKey() {
  return ['api', '/api/v1/semantic_layer/types'] as const
}

export function getApiV1SemanticLayerTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.semantic_layer.types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SemanticLayerTypesQueryKey>
  >({
    queryKey: getApiV1SemanticLayerTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.semantic_layer.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SemanticLayerTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SemanticLayerTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.semantic_layer.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SemanticLayerTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1SemanticLayerUuidQueryKey(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
) {
  return ['api', '/api/v1/semantic_layer/{uuid}', params] as const
}

export function getApiV1SemanticLayerUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SemanticLayerUuidQueryKey>
  >({
    queryKey: getApiV1SemanticLayerUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .semantic_layer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SemanticLayerUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SemanticLayerUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SemanticLayerUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1SemanticLayerUuidMutationKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}', 'PUT'] as const
}

export function getPutApiV1SemanticLayerUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.semantic_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SemanticLayerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_layer(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SemanticLayerUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SemanticLayerUuidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SemanticLayerUuidMutationKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}', 'DELETE'] as const
}

export function getDeleteApiV1SemanticLayerUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.semantic_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SemanticLayerUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_layer(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SemanticLayerUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SemanticLayerUuidMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SemanticLayerUuidClearCacheMutationKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}/clear_cache', 'POST'] as const
}

export function getPostApiV1SemanticLayerUuidClearCacheMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.semantic_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SemanticLayerUuidClearCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .semantic_layer(params)
        .clear_cache.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SemanticLayerUuidClearCache<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SemanticLayerUuidClearCacheMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SemanticLayerUuidSchemaRuntimeMutationKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}/schema/runtime', 'POST'] as const
}

export function getPostApiV1SemanticLayerUuidSchemaRuntimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.semantic_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SemanticLayerUuidSchemaRuntimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .semantic_layer(params)
        .schema.runtime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SemanticLayerUuidSchemaRuntime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SemanticLayerUuidSchemaRuntimeMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SemanticLayerUuidViewsMutationKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}/views', 'POST'] as const
}

export function getPostApiV1SemanticLayerUuidViewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.semantic_layer>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SemanticLayerUuidViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_layer(params).views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SemanticLayerUuidViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['views']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SemanticLayerUuidViewsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SemanticViewIndexMutationKey() {
  return ['api', '/api/v1/semantic_view/', 'POST'] as const
}

export function getPostApiV1SemanticViewIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_view.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.semantic_view.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.semantic_view.post>[0]
      options?: Parameters<typeof client.api.v1.semantic_view.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SemanticViewIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_view.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SemanticViewIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_view.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.semantic_view.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.semantic_view.post>[0]
            options?: Parameters<typeof client.api.v1.semantic_view.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SemanticViewIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SemanticViewIndexMutationKey() {
  return ['api', '/api/v1/semantic_view/', 'DELETE'] as const
}

export function getDeleteApiV1SemanticViewIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_view.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_view.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.semantic_view.delete>[0]
      options?: Parameters<typeof client.api.v1.semantic_view.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SemanticViewIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_view.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SemanticViewIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_view.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.semantic_view.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.semantic_view.delete>[0]
            options?: Parameters<typeof client.api.v1.semantic_view.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SemanticViewIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1SemanticViewPkMutationKey() {
  return ['api', '/api/v1/semantic_view/{pk}', 'PUT'] as const
}

export function getPutApiV1SemanticViewPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.semantic_view>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SemanticViewPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_view(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1SemanticViewPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.semantic_view>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1SemanticViewPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1SemanticViewPkMutationKey() {
  return ['api', '/api/v1/semantic_view/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1SemanticViewPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.semantic_view>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1SemanticViewPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.semantic_view(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1SemanticViewPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.semantic_view>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1SemanticViewPkMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SemanticViewPkStructureQueryKey(
  params: Parameters<typeof client.api.v1.semantic_view>[0],
) {
  return ['api', '/api/v1/semantic_view/{pk}/structure', params] as const
}

export function getApiV1SemanticViewPkStructureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_view>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SemanticViewPkStructureQueryKey>
  >({
    queryKey: getApiV1SemanticViewPkStructureQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .semantic_view(params)
        .structure.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SemanticViewPkStructure<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.semantic_view>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SemanticViewPkStructureQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SemanticViewPkStructureQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SqllabIndexQueryKey() {
  return ['api', '/api/v1/sqllab/'] as const
}

export function getApiV1SqllabIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.sqllab.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SqllabIndexQueryKey>
  >({
    queryKey: getApiV1SqllabIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sqllab.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SqllabIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SqllabIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.sqllab.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SqllabIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1SqllabEstimateIndexMutationKey() {
  return ['api', '/api/v1/sqllab/estimate/', 'POST'] as const
}

export function getPostApiV1SqllabEstimateIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.estimate.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sqllab.estimate.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.estimate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SqllabEstimateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sqllab.estimate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SqllabEstimateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.estimate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.sqllab.estimate.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.sqllab.estimate.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.estimate.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SqllabEstimateIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SqllabExecuteIndexMutationKey() {
  return ['api', '/api/v1/sqllab/execute/', 'POST'] as const
}

export function getPostApiV1SqllabExecuteIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.execute.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sqllab.execute.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.execute.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SqllabExecuteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sqllab.execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SqllabExecuteIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.execute.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.sqllab.execute.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.sqllab.execute.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.execute.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SqllabExecuteIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SqllabExportClientIdIndexQueryKey(
  params: Parameters<typeof client.api.v1.sqllab.export>[0],
) {
  return ['api', '/api/v1/sqllab/export/{client_id}/', params] as const
}

export function getApiV1SqllabExportClientIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sqllab.export>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.sqllab.export>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SqllabExportClientIdIndexQueryKey>
  >({
    queryKey: getApiV1SqllabExportClientIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sqllab
        .export(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SqllabExportClientIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.sqllab.export>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SqllabExportClientIdIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.sqllab.export>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SqllabExportClientIdIndexQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1SqllabExportStreamingIndexMutationKey() {
  return ['api', '/api/v1/sqllab/export_streaming/', 'POST'] as const
}

export function getPostApiV1SqllabExportStreamingIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.sqllab.export_streaming.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.export_streaming.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SqllabExportStreamingIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sqllab.export_streaming.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SqllabExportStreamingIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.sqllab.export_streaming.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.sqllab.export_streaming.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SqllabExportStreamingIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SqllabFormatSqlIndexMutationKey() {
  return ['api', '/api/v1/sqllab/format_sql/', 'POST'] as const
}

export function getPostApiV1SqllabFormatSqlIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.format_sql.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.format_sql.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sqllab.format_sql.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.format_sql.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SqllabFormatSqlIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sqllab.format_sql.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SqllabFormatSqlIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.format_sql.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.sqllab.format_sql.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.sqllab.format_sql.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.format_sql.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SqllabFormatSqlIndexMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1SqllabPermalinkMutationKey() {
  return ['api', '/api/v1/sqllab/permalink', 'POST'] as const
}

export function getPostApiV1SqllabPermalinkMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.permalink.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.permalink.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.sqllab.permalink.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.permalink.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SqllabPermalinkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.sqllab.permalink.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1SqllabPermalink<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.permalink.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.sqllab.permalink.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.sqllab.permalink.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.permalink.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SqllabPermalinkMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1SqllabPermalinkKeyQueryKey(
  params: Parameters<typeof client.api.v1.sqllab.permalink>[0],
) {
  return ['api', '/api/v1/sqllab/permalink/{key}', params] as const
}

export function getApiV1SqllabPermalinkKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sqllab.permalink>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SqllabPermalinkKeyQueryKey>
  >({
    queryKey: getApiV1SqllabPermalinkKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sqllab
        .permalink(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SqllabPermalinkKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.sqllab.permalink>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SqllabPermalinkKeyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1SqllabPermalinkKeyQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1SqllabResultsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.sqllab.results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sqllab/results/', keyArgs] as const
}

export function getApiV1SqllabResultsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.sqllab.results.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SqllabResultsIndexQueryKey>
  >({
    queryKey: getApiV1SqllabResultsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.sqllab.results.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1SqllabResultsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1SqllabResultsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.sqllab.results.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1SqllabResultsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1TagIndexQueryKey(options?: Parameters<typeof client.api.v1.tag.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/', keyArgs] as const
}

export function getApiV1TagIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tag.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagIndexQueryKey>
  >({
    queryKey: getApiV1TagIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1TagIndexMutationKey() {
  return ['api', '/api/v1/tag/', 'POST'] as const
}

export function getPostApiV1TagIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tag.post>[0]
      options?: Parameters<typeof client.api.v1.tag.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1TagIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tag.post>[0]
            options?: Parameters<typeof client.api.v1.tag.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1TagIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1TagIndexMutationKey() {
  return ['api', '/api/v1/tag/', 'DELETE'] as const
}

export function getDeleteApiV1TagIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.tag.delete>[0]
      options?: Parameters<typeof client.api.v1.tag.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TagIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1TagIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.tag.delete>[0]
            options?: Parameters<typeof client.api.v1.tag.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1TagIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1TagInfoQueryKey(
  options?: Parameters<typeof client.api.v1.tag._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/_info', keyArgs] as const
}

export function getApiV1TagInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tag._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagInfoQueryKey>
  >({
    queryKey: getApiV1TagInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagInfo<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1TagBulkCreateMutationKey() {
  return ['api', '/api/v1/tag/bulk_create', 'POST'] as const
}

export function getPostApiV1TagBulkCreateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.bulk_create.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.tag.bulk_create.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.tag.bulk_create.post>[0]
      options?: Parameters<typeof client.api.v1.tag.bulk_create.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagBulkCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag.bulk_create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1TagBulkCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.bulk_create.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tag.bulk_create.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.tag.bulk_create.post>[0]
            options?: Parameters<typeof client.api.v1.tag.bulk_create.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1TagBulkCreateMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1TagFavoriteStatusIndexQueryKey(
  options?: Parameters<typeof client.api.v1.tag.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/favorite_status/', keyArgs] as const
}

export function getApiV1TagFavoriteStatusIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.api.v1.tag.favorite_status.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagFavoriteStatusIndexQueryKey>
  >({
    queryKey: getApiV1TagFavoriteStatusIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag.favorite_status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagFavoriteStatusIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagFavoriteStatusIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag.favorite_status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagFavoriteStatusIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1TagGetObjectsIndexQueryKey(
  options?: Parameters<typeof client.api.v1.tag.get_objects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/get_objects/', keyArgs] as const
}

export function getApiV1TagGetObjectsIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.tag.get_objects.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagGetObjectsIndexQueryKey>
  >({
    queryKey: getApiV1TagGetObjectsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag.get_objects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagGetObjectsIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagGetObjectsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.tag.get_objects.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagGetObjectsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1TagRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.tag.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/related/{column_name}', params, keyArgs] as const
}

export function getApiV1TagRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1TagRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.tag
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.tag.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tag.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1TagRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1TagObjectTypeObjectIdIndexMutationKey() {
  return ['api', '/api/v1/tag/{object_type}/{object_id}/', 'POST'] as const
}

export function getPostApiV1TagObjectTypeObjectIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tag>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagObjectTypeObjectIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1TagObjectTypeObjectIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.tag>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1TagObjectTypeObjectIdIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1TagObjectTypeObjectIdTagIndexMutationKey() {
  return ['api', '/api/v1/tag/{object_type}/{object_id}/{tag}/', 'DELETE'] as const
}

export function getDeleteApiV1TagObjectTypeObjectIdTagIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tag>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TagObjectTypeObjectIdTagIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .tag(params)(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1TagObjectTypeObjectIdTagIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  params2: () => Parameters<ReturnType<typeof client.api.v1.tag>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1TagObjectTypeObjectIdTagIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1TagPkQueryKey(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/{pk}', params, keyArgs] as const
}

export function getApiV1TagPkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1TagPkQueryKey>
  >({
    queryKey: getApiV1TagPkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .tag(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1TagPk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1TagPkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1TagPkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1TagPkMutationKey() {
  return ['api', '/api/v1/tag/{pk}', 'PUT'] as const
}

export function getPutApiV1TagPkMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1TagPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1TagPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1TagPkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1TagPkMutationKey() {
  return ['api', '/api/v1/tag/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1TagPkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TagPkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1TagPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1TagPkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1TagPkFavoritesIndexMutationKey() {
  return ['api', '/api/v1/tag/{pk}/favorites/', 'POST'] as const
}

export function getPostApiV1TagPkFavoritesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1TagPkFavoritesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(params).favorites.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1TagPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1TagPkFavoritesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1TagPkFavoritesIndexMutationKey() {
  return ['api', '/api/v1/tag/{pk}/favorites/', 'DELETE'] as const
}

export function getDeleteApiV1TagPkFavoritesIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.tag>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1TagPkFavoritesIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.tag(params).favorites.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1TagPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.tag>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1TagPkFavoritesIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ThemeIndexQueryKey(
  options?: Parameters<typeof client.api.v1.theme.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/', keyArgs] as const
}

export function getApiV1ThemeIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.theme.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ThemeIndexQueryKey>
  >({
    queryKey: getApiV1ThemeIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.theme.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ThemeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ThemeIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.theme.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ThemeIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ThemeIndexMutationKey() {
  return ['api', '/api/v1/theme/', 'POST'] as const
}

export function getPostApiV1ThemeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.theme.post>[0]
      options?: Parameters<typeof client.api.v1.theme.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ThemeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ThemeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.theme.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.theme.post>[0]
            options?: Parameters<typeof client.api.v1.theme.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ThemeIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ThemeIndexMutationKey() {
  return ['api', '/api/v1/theme/', 'DELETE'] as const
}

export function getDeleteApiV1ThemeIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.theme.delete>[0]
      options?: Parameters<typeof client.api.v1.theme.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ThemeIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ThemeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.theme.delete>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.theme.delete>[0]
            options?: Parameters<typeof client.api.v1.theme.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ThemeIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ThemeInfoQueryKey(
  options?: Parameters<typeof client.api.v1.theme._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/_info', keyArgs] as const
}

export function getApiV1ThemeInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.theme._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.theme._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ThemeInfoQueryKey>
  >({
    queryKey: getApiV1ThemeInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.theme._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ThemeInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.theme._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.theme._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ThemeInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.theme._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ThemeInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ThemeExportIndexQueryKey(
  options?: Parameters<typeof client.api.v1.theme.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/export/', keyArgs] as const
}

export function getApiV1ThemeExportIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.theme.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.theme.export.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ThemeExportIndexQueryKey>
  >({
    queryKey: getApiV1ThemeExportIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.theme.export.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ThemeExportIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.theme.export.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.theme.export.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ThemeExportIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.theme.export.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ThemeExportIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ThemeImportIndexMutationKey() {
  return ['api', '/api/v1/theme/import/', 'POST'] as const
}

export function getPostApiV1ThemeImportIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.import.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.theme.import.post>[0]
      options?: Parameters<typeof client.api.v1.theme.import.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ThemeImportIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme.import.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ThemeImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.import.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.theme.import.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.theme.import.post>[0]
            options?: Parameters<typeof client.api.v1.theme.import.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ThemeImportIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ThemeRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.theme.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.theme.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/related/{column_name}', params, keyArgs] as const
}

export function getApiV1ThemeRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.theme.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ThemeRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1ThemeRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.theme
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ThemeRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.theme.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ThemeRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.theme.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1ThemeRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1ThemeSystemQueryKey() {
  return ['api', '/api/v1/theme/system'] as const
}

export function getApiV1ThemeSystemQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.theme.system.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.theme.system.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ThemeSystemQueryKey>
  >({
    queryKey: getApiV1ThemeSystemQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.theme.system.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ThemeSystem<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.theme.system.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.theme.system.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ThemeSystemQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.theme.system.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ThemeSystemQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteApiV1ThemeUnsetSystemDarkMutationKey() {
  return ['api', '/api/v1/theme/unset_system_dark', 'DELETE'] as const
}

export function getDeleteApiV1ThemeUnsetSystemDarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.theme.unset_system_dark.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.theme.unset_system_dark.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[0]
      options?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ThemeUnsetSystemDarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme.unset_system_dark.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ThemeUnsetSystemDark<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.theme.unset_system_dark.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.theme.unset_system_dark.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[0]
            options?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ThemeUnsetSystemDarkMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ThemeUnsetSystemDefaultMutationKey() {
  return ['api', '/api/v1/theme/unset_system_default', 'DELETE'] as const
}

export function getDeleteApiV1ThemeUnsetSystemDefaultMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.theme.unset_system_default.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.theme.unset_system_default.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[0]
      options?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ThemeUnsetSystemDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme.unset_system_default.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ThemeUnsetSystemDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.theme.unset_system_default.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.theme.unset_system_default.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[0]
            options?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ThemeUnsetSystemDefaultMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1ThemePkQueryKey(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.theme>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/{pk}', params, keyArgs] as const
}

export function getApiV1ThemePkQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.theme>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ThemePkQueryKey>
  >({
    queryKey: getApiV1ThemePkQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .theme(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ThemePk<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.theme>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ThemePkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.theme>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ThemePkQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiV1ThemePkMutationKey() {
  return ['api', '/api/v1/theme/{pk}', 'PUT'] as const
}

export function getPutApiV1ThemePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ThemePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ThemePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.theme>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ThemePkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1ThemePkMutationKey() {
  return ['api', '/api/v1/theme/{pk}', 'DELETE'] as const
}

export function getDeleteApiV1ThemePkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ThemePkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1ThemePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.theme>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1ThemePkMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1ThemePkSetSystemDarkMutationKey() {
  return ['api', '/api/v1/theme/{pk}/set_system_dark', 'PUT'] as const
}

export function getPutApiV1ThemePkSetSystemDarkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ThemePkSetSystemDarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.theme(params).set_system_dark.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ThemePkSetSystemDark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.theme>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ThemePkSetSystemDarkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutApiV1ThemePkSetSystemDefaultMutationKey() {
  return ['api', '/api/v1/theme/{pk}/set_system_default', 'PUT'] as const
}

export function getPutApiV1ThemePkSetSystemDefaultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.theme>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ThemePkSetSystemDefaultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .theme(params)
        .set_system_default.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1ThemePkSetSystemDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.theme>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.api.v1.theme>['set_system_default']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.theme>['set_system_default']['put']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1ThemePkSetSystemDefaultMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1UserUserIdAvatarPngQueryKey(
  params: Parameters<typeof client.api.v1.user>[0],
) {
  return ['api', '/api/v1/user/{user_id}/avatar.png', params] as const
}

export function getApiV1UserUserIdAvatarPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.user>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UserUserIdAvatarPngQueryKey>
  >({
    queryKey: getApiV1UserUserIdAvatarPngQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .user(params)
        ['avatar.png'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1UserUserIdAvatarPng<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.user>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1UserUserIdAvatarPngQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1UserUserIdAvatarPngQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1WidgetIndexQueryKey(
  options?: Parameters<typeof client.api.v1.widget.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/widget/', keyArgs] as const
}

export function getApiV1WidgetIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.widget.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WidgetIndexQueryKey>
  >({
    queryKey: getApiV1WidgetIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.widget.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WidgetIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WidgetIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.widget.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1WidgetIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1WidgetIndexMutationKey() {
  return ['api', '/api/v1/widget/', 'POST'] as const
}

export function getPostApiV1WidgetIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.widget.post>[0]
      options?: Parameters<typeof client.api.v1.widget.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WidgetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.widget.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1WidgetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.widget.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.widget.post>[0]
            options?: Parameters<typeof client.api.v1.widget.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1WidgetIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1WidgetInfoQueryKey(
  options?: Parameters<typeof client.api.v1.widget._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/widget/_info', keyArgs] as const
}

export function getApiV1WidgetInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.widget._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.widget._info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WidgetInfoQueryKey>
  >({
    queryKey: getApiV1WidgetInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.widget._info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WidgetInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.widget._info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.widget._info.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WidgetInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.widget._info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1WidgetInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1WidgetRelatedColumnNameQueryKey(
  params: Parameters<typeof client.api.v1.widget.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.widget.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/widget/related/{column_name}', params, keyArgs] as const
}

export function getApiV1WidgetRelatedColumnNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.widget.related>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WidgetRelatedColumnNameQueryKey>
  >({
    queryKey: getApiV1WidgetRelatedColumnNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.widget
        .related(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WidgetRelatedColumnName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.widget.related>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WidgetRelatedColumnNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.widget.related>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1WidgetRelatedColumnNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiV1WidgetWidgetUuidQueryKey(
  params: Parameters<typeof client.api.v1.widget>[0],
) {
  return ['api', '/api/v1/widget/{widget_uuid}', params] as const
}

export function getApiV1WidgetWidgetUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.widget>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WidgetWidgetUuidQueryKey>
  >({
    queryKey: getApiV1WidgetWidgetUuidQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .widget(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WidgetWidgetUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.widget>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WidgetWidgetUuidQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.widget>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1WidgetWidgetUuidQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutApiV1WidgetWidgetUuidMutationKey() {
  return ['api', '/api/v1/widget/{widget_uuid}', 'PUT'] as const
}

export function getPutApiV1WidgetWidgetUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.widget>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1WidgetWidgetUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.widget(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiV1WidgetWidgetUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.widget>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutApiV1WidgetWidgetUuidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiV1WidgetWidgetUuidMutationKey() {
  return ['api', '/api/v1/widget/{widget_uuid}', 'DELETE'] as const
}

export function getDeleteApiV1WidgetWidgetUuidMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.widget>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1WidgetWidgetUuidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.widget(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiV1WidgetWidgetUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.widget>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteApiV1WidgetWidgetUuidMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1WidgetsTypeWidgetTypeControlSchemaQueryKey(
  params: Parameters<typeof client.api.v1.widgets.type>[0],
) {
  return ['api', '/api/v1/widgets/type/{widget_type}/control-schema', params] as const
}

export function getApiV1WidgetsTypeWidgetTypeControlSchemaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widgets.type>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WidgetsTypeWidgetTypeControlSchemaQueryKey>
  >({
    queryKey: getApiV1WidgetsTypeWidgetTypeControlSchemaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.widgets
        .type(params)
        ['control-schema'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WidgetsTypeWidgetTypeControlSchema<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.v1.widgets.type>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WidgetsTypeWidgetTypeControlSchemaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiV1WidgetsTypeWidgetTypeControlSchemaQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostApiV1WidgetsTypeWidgetTypeControlSchemaMutationKey() {
  return ['api', '/api/v1/widgets/type/{widget_type}/control-schema', 'POST'] as const
}

export function getPostApiV1WidgetsTypeWidgetTypeControlSchemaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.widgets.type>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WidgetsTypeWidgetTypeControlSchemaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.widgets
        .type(params)
        ['control-schema'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1WidgetsTypeWidgetTypeControlSchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.widgets.type>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1WidgetsTypeWidgetTypeControlSchemaMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiV1WidgetsTypeWidgetTypeValidateMutationKey() {
  return ['api', '/api/v1/widgets/type/{widget_type}/validate', 'POST'] as const
}

export function getPostApiV1WidgetsTypeWidgetTypeValidateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.widgets.type>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1WidgetsTypeWidgetTypeValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.widgets.type(params).validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1WidgetsTypeWidgetTypeValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.widgets.type>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.widgets.type>['validate']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1WidgetsTypeWidgetTypeValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiV1WidgetsTypesQueryKey() {
  return ['api', '/api/v1/widgets/types'] as const
}

export function getApiV1WidgetsTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.widgets.types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1WidgetsTypesQueryKey>
  >({
    queryKey: getApiV1WidgetsTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.widgets.types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1WidgetsTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1WidgetsTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.widgets.types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1WidgetsTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
