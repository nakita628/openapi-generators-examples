import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiV1AdvancedDataTypeConvertKey(
  options?: Parameters<typeof client.api.v1.advanced_data_type.convert.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/advanced_data_type/convert', keyArgs] as const
}

export function useGetApiV1AdvancedDataTypeConvert<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.advanced_data_type.convert.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdvancedDataTypeConvertKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.advanced_data_type.convert.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AdvancedDataTypeConvert<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.advanced_data_type.convert.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdvancedDataTypeConvertKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.advanced_data_type.convert.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.advanced_data_type.convert.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AdvancedDataTypeTypesKey() {
  return ['api', '/api/v1/advanced_data_type/types'] as const
}

export function useGetApiV1AdvancedDataTypeTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.advanced_data_type.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdvancedDataTypeTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.advanced_data_type.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AdvancedDataTypeTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.advanced_data_type.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AdvancedDataTypeTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.advanced_data_type.types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.advanced_data_type.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AnnotationLayerIndexKey(
  options?: Parameters<typeof client.api.v1.annotation_layer.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/', keyArgs] as const
}

export function useGetApiV1AnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.annotation_layer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.annotation_layer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.annotation_layer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AnnotationLayerIndexKey() {
  return ['api', '/api/v1/annotation_layer/', 'POST'] as const
}

export function usePostApiV1AnnotationLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.annotation_layer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.annotation_layer.post>[0]
      options?: Parameters<typeof client.api.v1.annotation_layer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AnnotationLayerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.annotation_layer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.annotation_layer.post>[0]
        options?: Parameters<typeof client.api.v1.annotation_layer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.annotation_layer.post>[0]
            options?: Parameters<typeof client.api.v1.annotation_layer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.annotation_layer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AnnotationLayerIndexKey() {
  return ['api', '/api/v1/annotation_layer/', 'DELETE'] as const
}

export function useDeleteApiV1AnnotationLayerIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.annotation_layer.delete>[0]
      options?: Parameters<typeof client.api.v1.annotation_layer.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AnnotationLayerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.annotation_layer.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.annotation_layer.delete>[0]
        options?: Parameters<typeof client.api.v1.annotation_layer.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.annotation_layer.delete>[0]
            options?: Parameters<typeof client.api.v1.annotation_layer.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.annotation_layer.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AnnotationLayerInfoKey(
  options?: Parameters<typeof client.api.v1.annotation_layer._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/_info', keyArgs] as const
}

export function useGetApiV1AnnotationLayerInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.annotation_layer._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AnnotationLayerInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.annotation_layer._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.annotation_layer._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AnnotationLayerRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.annotation_layer.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1AnnotationLayerRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer
          .related(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AnnotationLayerRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer
          .related(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1AnnotationLayerPkKey(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/{pk}', params, keyArgs] as const
}

export function useGetApiV1AnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.annotation_layer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AnnotationLayerPkKey() {
  return ['api', '/api/v1/annotation_layer/{pk}', 'PUT'] as const
}

export function usePutApiV1AnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AnnotationLayerPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AnnotationLayerPkKey() {
  return ['api', '/api/v1/annotation_layer/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1AnnotationLayerPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AnnotationLayerPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AnnotationLayerPkAnnotationIndexKey(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/', params, keyArgs] as const
}

export function useGetApiV1AnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerPkAnnotationIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerPkAnnotationIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AnnotationLayerPkAnnotationIndexKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/', 'POST'] as const
}

export function usePostApiV1AnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AnnotationLayerPkAnnotationIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AnnotationLayerPkAnnotationIndexKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/', 'DELETE'] as const
}

export function useDeleteApiV1AnnotationLayerPkAnnotationIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AnnotationLayerPkAnnotationIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.annotation_layer>['annotation']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AnnotationLayerPkAnnotationAnnotationIdKey(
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

export function useGetApiV1AnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerPkAnnotationAnnotationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AnnotationLayerPkAnnotationAnnotationIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1AnnotationLayerPkAnnotationAnnotationIdKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}', 'PUT'] as const
}

export function usePutApiV1AnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1AnnotationLayerPkAnnotationAnnotationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1AnnotationLayerPkAnnotationAnnotationIdKey() {
  return ['api', '/api/v1/annotation_layer/{pk}/annotation/{annotation_id}', 'DELETE'] as const
}

export function useDeleteApiV1AnnotationLayerPkAnnotationAnnotationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.annotation_layer>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1AnnotationLayerPkAnnotationAnnotationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.annotation_layer>['annotation']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .annotation_layer(params)
          .annotation(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AssetsExportIndexKey() {
  return ['api', '/api/v1/assets/export/'] as const
}

export function useGetApiV1AssetsExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.assets.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AssetsExportIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.assets.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AssetsExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.assets.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AssetsExportIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.assets.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.assets.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1AssetsImportIndexKey() {
  return ['api', '/api/v1/assets/import/', 'POST'] as const
}

export function usePostApiV1AssetsImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.assets.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.assets.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.assets.import.post>[0]
      options?: Parameters<typeof client.api.v1.assets.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1AssetsImportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.assets.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.assets.import.post>[0]
        options?: Parameters<typeof client.api.v1.assets.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.assets.import.post>[0]
            options?: Parameters<typeof client.api.v1.assets.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.assets.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1AvailableDomainsIndexKey() {
  return ['api', '/api/v1/available_domains/'] as const
}

export function useGetApiV1AvailableDomainsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.available_domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.available_domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AvailableDomainsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.available_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1AvailableDomainsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.available_domains.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.available_domains.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1AvailableDomainsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.available_domains.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.available_domains.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CachekeyInvalidateKey() {
  return ['api', '/api/v1/cachekey/invalidate', 'POST'] as const
}

export function usePostApiV1CachekeyInvalidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.cachekey.invalidate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.cachekey.invalidate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.cachekey.invalidate.post>[0]
      options?: Parameters<typeof client.api.v1.cachekey.invalidate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CachekeyInvalidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.cachekey.invalidate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.cachekey.invalidate.post>[0]
        options?: Parameters<typeof client.api.v1.cachekey.invalidate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.cachekey.invalidate.post>[0]
            options?: Parameters<typeof client.api.v1.cachekey.invalidate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.cachekey.invalidate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CanvasIndexKey(
  options?: Parameters<typeof client.api.v1.canvas.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/', keyArgs] as const
}

export function useGetApiV1CanvasIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CanvasIndexKey() {
  return ['api', '/api/v1/canvas/', 'POST'] as const
}

export function usePostApiV1CanvasIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.canvas.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CanvasIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.canvas.post>[0]
        options?: Parameters<typeof client.api.v1.canvas.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.canvas.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CanvasIndexKey() {
  return ['api', '/api/v1/canvas/', 'DELETE'] as const
}

export function useDeleteApiV1CanvasIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.canvas.delete>[0]
      options?: Parameters<typeof client.api.v1.canvas.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CanvasIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.canvas.delete>[0]
        options?: Parameters<typeof client.api.v1.canvas.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.canvas.delete>[0]
            options?: Parameters<typeof client.api.v1.canvas.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CanvasInfoKey(
  options?: Parameters<typeof client.api.v1.canvas._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/_info', keyArgs] as const
}

export function useGetApiV1CanvasInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CanvasDraftKey() {
  return ['api', '/api/v1/canvas/draft'] as const
}

export function useGetApiV1CanvasDraft<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas.draft.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1CanvasDraftKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasDraft<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas.draft.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1CanvasDraftKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.draft.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1CanvasDraftKey() {
  return ['api', '/api/v1/canvas/draft', 'DELETE'] as const
}

export function useDeleteApiV1CanvasDraft<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.canvas.draft.delete>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CanvasDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.canvas.draft.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.canvas.draft.delete>[0]
        options?: Parameters<typeof client.api.v1.canvas.draft.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.canvas.draft.delete>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas.draft.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiV1CanvasDraftKey() {
  return ['api', '/api/v1/canvas/draft', 'PATCH'] as const
}

export function usePatchApiV1CanvasDraft<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.patch>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.draft.patch>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.canvas.draft.patch>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiV1CanvasDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.canvas.draft.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.canvas.draft.patch>[0]
        options?: Parameters<typeof client.api.v1.canvas.draft.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.canvas.draft.patch>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas.draft.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CanvasDraftCommitKey() {
  return ['api', '/api/v1/canvas/draft/commit', 'POST'] as const
}

export function usePostApiV1CanvasDraftCommit<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.canvas.draft.commit.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.canvas.draft.commit.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CanvasDraftCommitKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.canvas.draft.commit.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[0]
        options?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.commit.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas.draft.commit.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CanvasDraftRedoKey() {
  return ['api', '/api/v1/canvas/draft/redo', 'POST'] as const
}

export function usePostApiV1CanvasDraftRedo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.redo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.canvas.draft.redo.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.canvas.draft.redo.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.redo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CanvasDraftRedoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.canvas.draft.redo.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.canvas.draft.redo.post>[0]
        options?: Parameters<typeof client.api.v1.canvas.draft.redo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.canvas.draft.redo.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.redo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas.draft.redo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CanvasDraftUndoKey() {
  return ['api', '/api/v1/canvas/draft/undo', 'POST'] as const
}

export function usePostApiV1CanvasDraftUndo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.draft.undo.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.canvas.draft.undo.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.canvas.draft.undo.post>[0]
      options?: Parameters<typeof client.api.v1.canvas.draft.undo.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CanvasDraftUndoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.canvas.draft.undo.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.canvas.draft.undo.post>[0]
        options?: Parameters<typeof client.api.v1.canvas.draft.undo.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.canvas.draft.undo.post>[0]
            options?: Parameters<typeof client.api.v1.canvas.draft.undo.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas.draft.undo.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CanvasRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.canvas.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1CanvasRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CanvasSchemaKey() {
  return ['api', '/api/v1/canvas/schema'] as const
}

export function useGetApiV1CanvasSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1CanvasSchemaKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasSchema<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.canvas.schema.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1CanvasSchemaKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.canvas.schema.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas.schema.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CanvasIdOrUuidDefinitionKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
) {
  return ['api', '/api/v1/canvas/{id_or_uuid}/definition', params] as const
}

export function useGetApiV1CanvasIdOrUuidDefinition<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasIdOrUuidDefinitionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas(params).definition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasIdOrUuidDefinition<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasIdOrUuidDefinitionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas(params).definition.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CanvasIdOrUuidDefinitionChangesKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/{id_or_uuid}/definition/changes', params, keyArgs] as const
}

export function useGetApiV1CanvasIdOrUuidDefinitionChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasIdOrUuidDefinitionChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .canvas(params)
          .definition.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasIdOrUuidDefinitionChanges<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasIdOrUuidDefinitionChangesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['definition']['changes']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .canvas(params)
          .definition.changes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CanvasIdOrUuidDraftKey() {
  return ['api', '/api/v1/canvas/{id_or_uuid}/draft', 'POST'] as const
}

export function usePostApiV1CanvasIdOrUuidDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['draft']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['draft']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CanvasIdOrUuidDraftKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['draft']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.canvas>['draft']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas(params).draft.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CanvasIdOrUuidPlacementPlacementIdDataKey() {
  return ['api', '/api/v1/canvas/{id_or_uuid}/placement/{placement_id}/data', 'POST'] as const
}

export function usePostApiV1CanvasIdOrUuidPlacementPlacementIdData<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['placement']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CanvasIdOrUuidPlacementPlacementIdDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['placement']>['data']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .canvas(params)
          .placement(params2)
          .data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CanvasPkKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.canvas>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/canvas/{pk}', params, keyArgs] as const
}

export function useGetApiV1CanvasPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CanvasPkKey() {
  return ['api', '/api/v1/canvas/{pk}', 'PUT'] as const
}

export function usePutApiV1CanvasPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CanvasPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.canvas>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CanvasPkKey() {
  return ['api', '/api/v1/canvas/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1CanvasPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CanvasPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.canvas>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.canvas(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CanvasUuidStrVersionsIndexKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
) {
  return ['api', '/api/v1/canvas/{uuid_str}/versions/', params] as const
}

export function useGetApiV1CanvasUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.canvas(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CanvasUuidStrVersionsVersionUuidStrIndexKey(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
) {
  return ['api', '/api/v1/canvas/{uuid_str}/versions/{version_uuid_str}/', params, params2] as const
}

export function useGetApiV1CanvasUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasUuidStrVersionsVersionUuidStrIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .canvas(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CanvasUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CanvasUuidStrVersionsVersionUuidStrIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .canvas(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CanvasUuidStrVersionsVersionUuidStrRestoreKey() {
  return ['api', '/api/v1/canvas/{uuid_str}/versions/{version_uuid_str}/restore', 'POST'] as const
}

export function usePostApiV1CanvasUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.canvas>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.canvas>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CanvasUuidStrVersionsVersionUuidStrRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.canvas>['versions']>['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .canvas(params)
          .versions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ChartIndexKey(options?: Parameters<typeof client.api.v1.chart.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/', keyArgs] as const
}

export function useGetApiV1ChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ChartIndexKey() {
  return ['api', '/api/v1/chart/', 'POST'] as const
}

export function usePostApiV1ChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.chart.post>[0]
      options?: Parameters<typeof client.api.v1.chart.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.chart.post>[0]
        options?: Parameters<typeof client.api.v1.chart.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.chart.post>[0]
            options?: Parameters<typeof client.api.v1.chart.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ChartIndexKey() {
  return ['api', '/api/v1/chart/', 'DELETE'] as const
}

export function useDeleteApiV1ChartIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.chart.delete>[0]
      options?: Parameters<typeof client.api.v1.chart.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ChartIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.chart.delete>[0]
        options?: Parameters<typeof client.api.v1.chart.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.chart.delete>[0]
            options?: Parameters<typeof client.api.v1.chart.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ChartInfoKey(
  options?: Parameters<typeof client.api.v1.chart._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/_info', keyArgs] as const
}

export function useGetApiV1ChartInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ChartDataKey() {
  return ['api', '/api/v1/chart/data', 'POST'] as const
}

export function usePostApiV1ChartData<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.data.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.data.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.chart.data.post>[0]
      options?: Parameters<typeof client.api.v1.chart.data.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.data.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.chart.data.post>[0]
        options?: Parameters<typeof client.api.v1.chart.data.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.chart.data.post>[0]
            options?: Parameters<typeof client.api.v1.chart.data.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart.data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartDataStopKey() {
  return ['api', '/api/v1/chart/data/stop', 'POST'] as const
}

export function usePostApiV1ChartDataStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.data.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.chart.data.stop.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.chart.data.stop.post>[0]
      options?: Parameters<typeof client.api.v1.chart.data.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartDataStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.chart.data.stop.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.chart.data.stop.post>[0]
        options?: Parameters<typeof client.api.v1.chart.data.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.chart.data.stop.post>[0]
            options?: Parameters<typeof client.api.v1.chart.data.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart.data.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ChartExportIndexKey(
  options?: Parameters<typeof client.api.v1.chart.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/export/', keyArgs] as const
}

export function useGetApiV1ChartExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChartFavoriteStatusIndexKey(
  options?: Parameters<typeof client.api.v1.chart.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/favorite_status/', keyArgs] as const
}

export function useGetApiV1ChartFavoriteStatusIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart.favorite_status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartFavoriteStatusIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.favorite_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartFavoriteStatusIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.chart.favorite_status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartFavoriteStatusIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.chart.favorite_status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.favorite_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ChartImportIndexKey() {
  return ['api', '/api/v1/chart/import/', 'POST'] as const
}

export function usePostApiV1ChartImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.chart.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.chart.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.chart.import.post>[0]
      options?: Parameters<typeof client.api.v1.chart.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartImportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.chart.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.chart.import.post>[0]
        options?: Parameters<typeof client.api.v1.chart.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.chart.import.post>[0]
            options?: Parameters<typeof client.api.v1.chart.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ChartRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.chart.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1ChartRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ChartWarmUpCacheKey() {
  return ['api', '/api/v1/chart/warm_up_cache', 'PUT'] as const
}

export function usePutApiV1ChartWarmUpCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.chart.warm_up_cache.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.chart.warm_up_cache.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[0]
      options?: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ChartWarmUpCacheKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.chart.warm_up_cache.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[0]
        options?: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[0]
            options?: Parameters<typeof client.api.v1.chart.warm_up_cache.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart.warm_up_cache.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ChartIdOrUuidKey(params: Parameters<typeof client.api.v1.chart>[0]) {
  return ['api', '/api/v1/chart/{id_or_uuid}', params] as const
}

export function useGetApiV1ChartIdOrUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartIdOrUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartIdOrUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartIdOrUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ChartPkKey() {
  return ['api', '/api/v1/chart/{pk}', 'PUT'] as const
}

export function usePutApiV1ChartPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ChartPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ChartPkKey() {
  return ['api', '/api/v1/chart/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1ChartPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ChartPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ChartPkCacheScreenshotIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/{pk}/cache_screenshot/', params, keyArgs] as const
}

export function useGetApiV1ChartPkCacheScreenshotIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkCacheScreenshotIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .cache_screenshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartPkCacheScreenshotIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkCacheScreenshotIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['cache_screenshot']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .cache_screenshot.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChartPkDataIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/{pk}/data/', params, keyArgs] as const
}

export function useGetApiV1ChartPkDataIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkDataIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartPkDataIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['data']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkDataIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).data.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChartPkDeckLayersIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
) {
  return ['api', '/api/v1/chart/{pk}/deck_layers/', params] as const
}

export function useGetApiV1ChartPkDeckLayersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkDeckLayersIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).deck_layers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartPkDeckLayersIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkDeckLayersIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['deck_layers']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).deck_layers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ChartPkFavoritesIndexKey() {
  return ['api', '/api/v1/chart/{pk}/favorites/', 'POST'] as const
}

export function usePostApiV1ChartPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartPkFavoritesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .chart(params)
          .favorites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ChartPkFavoritesIndexKey() {
  return ['api', '/api/v1/chart/{pk}/favorites/', 'DELETE'] as const
}

export function useDeleteApiV1ChartPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ChartPkFavoritesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['favorites']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .chart(params)
          .favorites.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ChartPkScreenshotDigestIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['screenshot']>[0],
) {
  return ['api', '/api/v1/chart/{pk}/screenshot/{digest}/', params, params2] as const
}

export function useGetApiV1ChartPkScreenshotDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['screenshot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkScreenshotDigestIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .screenshot(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartPkScreenshotDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['screenshot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkScreenshotDigestIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .screenshot(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChartPkThumbnailDigestIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['thumbnail']>[0],
) {
  return ['api', '/api/v1/chart/{pk}/thumbnail/{digest}/', params, params2] as const
}

export function useGetApiV1ChartPkThumbnailDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['thumbnail']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkThumbnailDigestIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .thumbnail(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartPkThumbnailDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['thumbnail']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartPkThumbnailDigestIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['thumbnail']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .thumbnail(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChartUuidStrActivityIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.chart>['activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/chart/{uuid_str}/activity/', params, keyArgs] as const
}

export function useGetApiV1ChartUuidStrActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartUuidStrActivityIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartUuidStrActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartUuidStrActivityIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChartUuidStrVersionsIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
) {
  return ['api', '/api/v1/chart/{uuid_str}/versions/', params] as const
}

export function useGetApiV1ChartUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.chart>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.chart(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ChartUuidStrVersionsVersionUuidStrIndexKey(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
) {
  return ['api', '/api/v1/chart/{uuid_str}/versions/{version_uuid_str}/', params, params2] as const
}

export function useGetApiV1ChartUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartUuidStrVersionsVersionUuidStrIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ChartUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ChartUuidStrVersionsVersionUuidStrIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .chart(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ChartUuidStrVersionsVersionUuidStrRestoreKey() {
  return ['api', '/api/v1/chart/{uuid_str}/versions/{version_uuid_str}/restore', 'POST'] as const
}

export function usePostApiV1ChartUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.chart>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartUuidStrVersionsVersionUuidStrRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.chart>['versions']>['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .chart(params)
          .versions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartUuidPurgeKey() {
  return ['api', '/api/v1/chart/{uuid}/purge', 'POST'] as const
}

export function usePostApiV1ChartUuidPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['purge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartUuidPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['purge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.chart(params).purge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartUuidRestoreKey() {
  return ['api', '/api/v1/chart/{uuid}/restore', 'POST'] as const
}

export function usePostApiV1ChartUuidRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.chart>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartUuidRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.chart>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.chart>['restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .chart(params)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CssTemplateIndexKey(
  options?: Parameters<typeof client.api.v1.css_template.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/', keyArgs] as const
}

export function useGetApiV1CssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.css_template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.css_template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplateIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.css_template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.css_template.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.css_template.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplateIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.css_template.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CssTemplateIndexKey() {
  return ['api', '/api/v1/css_template/', 'POST'] as const
}

export function usePostApiV1CssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.css_template.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.css_template.post>[0]
      options?: Parameters<typeof client.api.v1.css_template.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CssTemplateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.css_template.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.css_template.post>[0]
        options?: Parameters<typeof client.api.v1.css_template.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.css_template.post>[0]
            options?: Parameters<typeof client.api.v1.css_template.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.css_template.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CssTemplateIndexKey() {
  return ['api', '/api/v1/css_template/', 'DELETE'] as const
}

export function useDeleteApiV1CssTemplateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.css_template.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.css_template.delete>[0]
      options?: Parameters<typeof client.api.v1.css_template.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CssTemplateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.css_template.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.css_template.delete>[0]
        options?: Parameters<typeof client.api.v1.css_template.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.css_template.delete>[0]
            options?: Parameters<typeof client.api.v1.css_template.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.css_template.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CssTemplateInfoKey(
  options?: Parameters<typeof client.api.v1.css_template._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/_info', keyArgs] as const
}

export function useGetApiV1CssTemplateInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.css_template._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplateInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CssTemplateInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.css_template._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplateInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.css_template._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CssTemplateRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.css_template.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.css_template.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1CssTemplateRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.css_template.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplateRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CssTemplateRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.css_template.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplateRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CssTemplatePkKey(
  params: Parameters<typeof client.api.v1.css_template>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.css_template>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/css_template/{pk}', params, keyArgs] as const
}

export function useGetApiV1CssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.css_template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplatePkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.css_template>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CssTemplatePkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.css_template(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CssTemplatePkKey() {
  return ['api', '/api/v1/css_template/{pk}', 'PUT'] as const
}

export function usePutApiV1CssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CssTemplatePkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.css_template>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.css_template(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CssTemplatePkKey() {
  return ['api', '/api/v1/css_template/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1CssTemplatePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.css_template>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CssTemplatePkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.css_template>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.css_template>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .css_template(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardIndexKey(
  options?: Parameters<typeof client.api.v1.dashboard.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/', keyArgs] as const
}

export function useGetApiV1DashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DashboardIndexKey() {
  return ['api', '/api/v1/dashboard/', 'POST'] as const
}

export function usePostApiV1DashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.dashboard.post>[0]
      options?: Parameters<typeof client.api.v1.dashboard.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.dashboard.post>[0]
        options?: Parameters<typeof client.api.v1.dashboard.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.dashboard.post>[0]
            options?: Parameters<typeof client.api.v1.dashboard.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dashboard.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DashboardIndexKey() {
  return ['api', '/api/v1/dashboard/', 'DELETE'] as const
}

export function useDeleteApiV1DashboardIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.dashboard.delete>[0]
      options?: Parameters<typeof client.api.v1.dashboard.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DashboardIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.dashboard.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.dashboard.delete>[0]
        options?: Parameters<typeof client.api.v1.dashboard.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.dashboard.delete>[0]
            options?: Parameters<typeof client.api.v1.dashboard.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dashboard.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardInfoKey(
  options?: Parameters<typeof client.api.v1.dashboard._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/_info', keyArgs] as const
}

export function useGetApiV1DashboardInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dashboard._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardExportIndexKey(
  options?: Parameters<typeof client.api.v1.dashboard.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/export/', keyArgs] as const
}

export function useGetApiV1DashboardExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dashboard.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardExportXlsxDownloadJobIdIndexKey(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.download>[0],
) {
  return ['api', '/api/v1/dashboard/export_xlsx/download/{job_id}/', params] as const
}

export function useGetApiV1DashboardExportXlsxDownloadJobIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardExportXlsxDownloadJobIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.export_xlsx
          .download(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardExportXlsxDownloadJobIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.download>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardExportXlsxDownloadJobIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.download>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.export_xlsx
          .download(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardExportXlsxStatusJobIdIndexKey(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.status>[0],
) {
  return ['api', '/api/v1/dashboard/export_xlsx/status/{job_id}/', params] as const
}

export function useGetApiV1DashboardExportXlsxStatusJobIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardExportXlsxStatusJobIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.export_xlsx
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardExportXlsxStatusJobIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.export_xlsx.status>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardExportXlsxStatusJobIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.export_xlsx.status>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.export_xlsx
          .status(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardFavoriteStatusIndexKey(
  options?: Parameters<typeof client.api.v1.dashboard.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/favorite_status/', keyArgs] as const
}

export function useGetApiV1DashboardFavoriteStatusIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard.favorite_status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardFavoriteStatusIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.favorite_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardFavoriteStatusIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dashboard.favorite_status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardFavoriteStatusIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dashboard.favorite_status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.favorite_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DashboardImportIndexKey() {
  return ['api', '/api/v1/dashboard/import/', 'POST'] as const
}

export function usePostApiV1DashboardImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dashboard.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dashboard.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.dashboard.import.post>[0]
      options?: Parameters<typeof client.api.v1.dashboard.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardImportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dashboard.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.dashboard.import.post>[0]
        options?: Parameters<typeof client.api.v1.dashboard.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.dashboard.import.post>[0]
            options?: Parameters<typeof client.api.v1.dashboard.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dashboard.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardPermalinkKeyKey(
  params: Parameters<typeof client.api.v1.dashboard.permalink>[0],
) {
  return ['api', '/api/v1/dashboard/permalink/{key}', params] as const
}

export function useGetApiV1DashboardPermalinkKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.permalink>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPermalinkKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.permalink(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardPermalinkKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.permalink>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPermalinkKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.permalink(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.dashboard.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1DashboardRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardIdOrSlugKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{id_or_slug}', params, keyArgs] as const
}

export function useGetApiV1DashboardIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardIdOrSlug<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardIdOrSlugChartsKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/charts', params] as const
}

export function useGetApiV1DashboardIdOrSlugCharts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugChartsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).charts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardIdOrSlugCharts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugChartsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['charts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).charts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DashboardIdOrSlugCopyIndexKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/copy/', 'POST'] as const
}

export function usePostApiV1DashboardIdOrSlugCopyIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardIdOrSlugCopyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['copy']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .copy.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardIdOrSlugDatasetsKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/datasets', params] as const
}

export function useGetApiV1DashboardIdOrSlugDatasets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugDatasetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardIdOrSlugDatasets<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugDatasetsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['datasets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardIdOrSlugEmbeddedKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', params] as const
}

export function useGetApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugEmbeddedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).embedded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugEmbeddedKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).embedded.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DashboardIdOrSlugEmbeddedKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', 'PUT'] as const
}

export function usePutApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DashboardIdOrSlugEmbeddedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .embedded.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DashboardIdOrSlugEmbeddedKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', 'POST'] as const
}

export function usePostApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardIdOrSlugEmbeddedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .embedded.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DashboardIdOrSlugEmbeddedKey() {
  return ['api', '/api/v1/dashboard/{id_or_slug}/embedded', 'DELETE'] as const
}

export function useDeleteApiV1DashboardIdOrSlugEmbedded<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DashboardIdOrSlugEmbeddedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['embedded']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .embedded.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardIdOrSlugTabsKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{id_or_slug}/tabs', params] as const
}

export function useGetApiV1DashboardIdOrSlugTabs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugTabsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).tabs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardIdOrSlugTabs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardIdOrSlugTabsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['tabs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).tabs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DashboardPkKey() {
  return ['api', '/api/v1/dashboard/{pk}', 'PUT'] as const
}

export function usePutApiV1DashboardPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DashboardPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dashboard(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DashboardPkKey() {
  return ['api', '/api/v1/dashboard/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1DashboardPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DashboardPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dashboard(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DashboardPkCacheDashboardScreenshotIndexKey() {
  return ['api', '/api/v1/dashboard/{pk}/cache_dashboard_screenshot/', 'POST'] as const
}

export function usePostApiV1DashboardPkCacheDashboardScreenshotIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardPkCacheDashboardScreenshotIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['cache_dashboard_screenshot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .cache_dashboard_screenshot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1DashboardPkChartCustomizationsKey() {
  return ['api', '/api/v1/dashboard/{pk}/chart_customizations', 'PUT'] as const
}

export function usePutApiV1DashboardPkChartCustomizations<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DashboardPkChartCustomizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['chart_customizations']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .chart_customizations.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1DashboardPkColorsKey() {
  return ['api', '/api/v1/dashboard/{pk}/colors', 'PUT'] as const
}

export function usePutApiV1DashboardPkColors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DashboardPkColorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['colors']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .colors.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardPkExportAsExampleIndexKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{pk}/export_as_example/', params, keyArgs] as const
}

export function useGetApiV1DashboardPkExportAsExampleIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkExportAsExampleIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .export_as_example.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardPkExportAsExampleIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkExportAsExampleIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_as_example']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .export_as_example.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DashboardPkExportXlsxIndexKey() {
  return ['api', '/api/v1/dashboard/{pk}/export_xlsx/', 'POST'] as const
}

export function usePostApiV1DashboardPkExportXlsxIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardPkExportXlsxIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['export_xlsx']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .export_xlsx.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DashboardPkFavoritesIndexKey() {
  return ['api', '/api/v1/dashboard/{pk}/favorites/', 'POST'] as const
}

export function usePostApiV1DashboardPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardPkFavoritesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .favorites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DashboardPkFavoritesIndexKey() {
  return ['api', '/api/v1/dashboard/{pk}/favorites/', 'DELETE'] as const
}

export function useDeleteApiV1DashboardPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DashboardPkFavoritesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['favorites']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .favorites.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DashboardPkFilterStateKey() {
  return ['api', '/api/v1/dashboard/{pk}/filter_state', 'POST'] as const
}

export function usePostApiV1DashboardPkFilterState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardPkFilterStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dashboard>['filter_state']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .filter_state.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardPkFilterStateKeyKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
) {
  return ['api', '/api/v1/dashboard/{pk}/filter_state/{key}', params, params2] as const
}

export function useGetApiV1DashboardPkFilterStateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkFilterStateKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .filter_state(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardPkFilterStateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkFilterStateKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .filter_state(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DashboardPkFilterStateKeyKey() {
  return ['api', '/api/v1/dashboard/{pk}/filter_state/{key}', 'PUT'] as const
}

export function usePutApiV1DashboardPkFilterStateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DashboardPkFilterStateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .filter_state(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DashboardPkFilterStateKeyKey() {
  return ['api', '/api/v1/dashboard/{pk}/filter_state/{key}', 'DELETE'] as const
}

export function useDeleteApiV1DashboardPkFilterStateKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['filter_state']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DashboardPkFilterStateKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['filter_state']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .filter_state(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1DashboardPkFiltersKey() {
  return ['api', '/api/v1/dashboard/{pk}/filters', 'PUT'] as const
}

export function usePutApiV1DashboardPkFilters<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DashboardPkFiltersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['filters']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .filters.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DashboardPkPermalinkKey() {
  return ['api', '/api/v1/dashboard/{pk}/permalink', 'POST'] as const
}

export function usePostApiV1DashboardPkPermalink<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardPkPermalinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['permalink']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .permalink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DashboardPkScreenshotDigestIndexKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['screenshot']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{pk}/screenshot/{digest}/', params, params2, keyArgs] as const
}

export function useGetApiV1DashboardPkScreenshotDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['screenshot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkScreenshotDigestIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .screenshot(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardPkScreenshotDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['screenshot']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkScreenshotDigestIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['screenshot']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .screenshot(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardPkThumbnailDigestIndexKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>[0],
) {
  return ['api', '/api/v1/dashboard/{pk}/thumbnail/{digest}/', params, params2] as const
}

export function useGetApiV1DashboardPkThumbnailDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkThumbnailDigestIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .thumbnail(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardPkThumbnailDigestIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardPkThumbnailDigestIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['thumbnail']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .thumbnail(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardUuidStrActivityIndexKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dashboard/{uuid_str}/activity/', params, keyArgs] as const
}

export function useGetApiV1DashboardUuidStrActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardUuidStrActivityIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardUuidStrActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardUuidStrActivityIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardUuidStrVersionsIndexKey(
  params: Parameters<typeof client.api.v1.dashboard>[0],
) {
  return ['api', '/api/v1/dashboard/{uuid_str}/versions/', params] as const
}

export function useGetApiV1DashboardUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dashboard(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DashboardUuidStrVersionsVersionUuidStrIndexKey(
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

export function useGetApiV1DashboardUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardUuidStrVersionsVersionUuidStrIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DashboardUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DashboardUuidStrVersionsVersionUuidStrIndexKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DashboardUuidStrVersionsVersionUuidStrRestoreKey() {
  return [
    'api',
    '/api/v1/dashboard/{uuid_str}/versions/{version_uuid_str}/restore',
    'POST',
  ] as const
}

export function usePostApiV1DashboardUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dashboard>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardUuidStrVersionsVersionUuidStrRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dashboard>['versions']>['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .versions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DashboardUuidPurgeKey() {
  return ['api', '/api/v1/dashboard/{uuid}/purge', 'POST'] as const
}

export function usePostApiV1DashboardUuidPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardUuidPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['purge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .purge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DashboardUuidRestoreKey() {
  return ['api', '/api/v1/dashboard/{uuid}/restore', 'POST'] as const
}

export function usePostApiV1DashboardUuidRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dashboard>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DashboardUuidRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dashboard>['restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dashboard(params)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatabaseIndexKey(
  options?: Parameters<typeof client.api.v1.database.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/', keyArgs] as const
}

export function useGetApiV1DatabaseIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabaseIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.database.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatabaseIndexKey() {
  return ['api', '/api/v1/database/', 'POST'] as const
}

export function usePostApiV1DatabaseIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.database.post>[0]
      options?: Parameters<typeof client.api.v1.database.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabaseIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.database.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.database.post>[0]
        options?: Parameters<typeof client.api.v1.database.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.database.post>[0]
            options?: Parameters<typeof client.api.v1.database.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.database.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatabaseInfoKey(
  options?: Parameters<typeof client.api.v1.database._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/_info', keyArgs] as const
}

export function useGetApiV1DatabaseInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabaseInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabaseAvailableIndexKey() {
  return ['api', '/api/v1/database/available/'] as const
}

export function useGetApiV1DatabaseAvailableIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.available.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseAvailableIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabaseAvailableIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.available.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.available.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseAvailableIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.available.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.available.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabaseExportIndexKey(
  options?: Parameters<typeof client.api.v1.database.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/export/', keyArgs] as const
}

export function useGetApiV1DatabaseExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabaseExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatabaseImportIndexKey() {
  return ['api', '/api/v1/database/import/', 'POST'] as const
}

export function usePostApiV1DatabaseImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.database.import.post>[0]
      options?: Parameters<typeof client.api.v1.database.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabaseImportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.database.import.post>[0]
        options?: Parameters<typeof client.api.v1.database.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.database.import.post>[0]
            options?: Parameters<typeof client.api.v1.database.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.database.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatabaseOauth2IndexKey(
  options?: Parameters<typeof client.api.v1.database.oauth2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/oauth2/', keyArgs] as const
}

export function useGetApiV1DatabaseOauth2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.oauth2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseOauth2IndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.oauth2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabaseOauth2Index<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.database.oauth2.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseOauth2IndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.oauth2.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.oauth2.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabaseRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.database.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1DatabaseRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabaseRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabaseRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatabaseTestConnectionIndexKey() {
  return ['api', '/api/v1/database/test_connection/', 'POST'] as const
}

export function usePostApiV1DatabaseTestConnectionIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.test_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.test_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.database.test_connection.post>[0]
      options?: Parameters<typeof client.api.v1.database.test_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabaseTestConnectionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.test_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.database.test_connection.post>[0]
        options?: Parameters<typeof client.api.v1.database.test_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.database.test_connection.post>[0]
            options?: Parameters<typeof client.api.v1.database.test_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.database.test_connection.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatabaseUploadMetadataIndexKey() {
  return ['api', '/api/v1/database/upload_metadata/', 'POST'] as const
}

export function usePostApiV1DatabaseUploadMetadataIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.upload_metadata.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.upload_metadata.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.database.upload_metadata.post>[0]
      options?: Parameters<typeof client.api.v1.database.upload_metadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabaseUploadMetadataIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.upload_metadata.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.database.upload_metadata.post>[0]
        options?: Parameters<typeof client.api.v1.database.upload_metadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.database.upload_metadata.post>[0]
            options?: Parameters<typeof client.api.v1.database.upload_metadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.database.upload_metadata.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatabaseValidateParametersIndexKey() {
  return ['api', '/api/v1/database/validate_parameters/', 'POST'] as const
}

export function usePostApiV1DatabaseValidateParametersIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.database.validate_parameters.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.database.validate_parameters.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.database.validate_parameters.post>[0]
      options?: Parameters<typeof client.api.v1.database.validate_parameters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabaseValidateParametersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.database.validate_parameters.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.database.validate_parameters.post>[0]
        options?: Parameters<typeof client.api.v1.database.validate_parameters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.database.validate_parameters.post>[0]
            options?: Parameters<typeof client.api.v1.database.validate_parameters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.database.validate_parameters.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatabasePkKey(params: Parameters<typeof client.api.v1.database>[0]) {
  return ['api', '/api/v1/database/{pk}', params] as const
}

export function useGetApiV1DatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DatabasePkKey() {
  return ['api', '/api/v1/database/{pk}', 'PUT'] as const
}

export function usePutApiV1DatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.database>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DatabasePkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.database>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.database>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.database>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.database(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DatabasePkKey() {
  return ['api', '/api/v1/database/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1DatabasePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DatabasePkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.database>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.database(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatabasePkCatalogsIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['catalogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/catalogs/', params, keyArgs] as const
}

export function useGetApiV1DatabasePkCatalogsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['catalogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkCatalogsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkCatalogsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['catalogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkCatalogsIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkConnectionKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/connection', params] as const
}

export function useGetApiV1DatabasePkConnection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['connection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkConnectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).connection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkConnection<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['connection']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkConnectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['connection']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).connection.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkEncryptedExtraHintsIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/encrypted_extra_hints/', params] as const
}

export function useGetApiV1DatabasePkEncryptedExtraHintsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkEncryptedExtraHintsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .encrypted_extra_hints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkEncryptedExtraHintsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkEncryptedExtraHintsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['encrypted_extra_hints']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .encrypted_extra_hints.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkFunctionNamesIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/function_names/', params] as const
}

export function useGetApiV1DatabasePkFunctionNamesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['function_names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkFunctionNamesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .function_names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkFunctionNamesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['function_names']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkFunctionNamesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['function_names']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .function_names.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkOauth2TokensIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/oauth2_tokens/', params, keyArgs] as const
}

export function useGetApiV1DatabasePkOauth2TokensIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkOauth2TokensIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .oauth2_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkOauth2TokensIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkOauth2TokensIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .oauth2_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatabasePkOauth2TokensAllIndexKey() {
  return ['api', '/api/v1/database/{pk}/oauth2_tokens/all/', 'POST'] as const
}

export function usePostApiV1DatabasePkOauth2TokensAllIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabasePkOauth2TokensAllIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['all']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .database(params)
          .oauth2_tokens.all.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatabasePkOauth2TokensDeleteIndexKey() {
  return ['api', '/api/v1/database/{pk}/oauth2_tokens/delete/', 'POST'] as const
}

export function usePostApiV1DatabasePkOauth2TokensDeleteIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabasePkOauth2TokensDeleteIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['oauth2_tokens']['delete']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .database(params)
          .oauth2_tokens.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatabasePkRelatedObjectsIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/related_objects/', params] as const
}

export function useGetApiV1DatabasePkRelatedObjectsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['related_objects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkRelatedObjectsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .related_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkRelatedObjectsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['related_objects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkRelatedObjectsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .related_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkSchemasIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/schemas/', params, keyArgs] as const
}

export function useGetApiV1DatabasePkSchemasIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSchemasIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkSchemasIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['schemas']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSchemasIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['schemas']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).schemas.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkSchemasAccessForFileUploadIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
) {
  return ['api', '/api/v1/database/{pk}/schemas_access_for_file_upload/', params] as const
}

export function useGetApiV1DatabasePkSchemasAccessForFileUploadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSchemasAccessForFileUploadIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .schemas_access_for_file_upload.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkSchemasAccessForFileUploadIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSchemasAccessForFileUploadIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.database>['schemas_access_for_file_upload']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .schemas_access_for_file_upload.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkSelectStarTableNameIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
) {
  return ['api', '/api/v1/database/{pk}/select_star/{table_name}/', params, params2] as const
}

export function useGetApiV1DatabasePkSelectStarTableNameIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSelectStarTableNameIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .select_star(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkSelectStarTableNameIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.database>['select_star']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSelectStarTableNameIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .select_star(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkSelectStarTableNameSchemaNameIndexKey(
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

export function useGetApiV1DatabasePkSelectStarTableNameSchemaNameIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSelectStarTableNameSchemaNameIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .select_star(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkSelectStarTableNameSchemaNameIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkSelectStarTableNameSchemaNameIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['select_star']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .select_star(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatabasePkSyncPermissionsIndexKey() {
  return ['api', '/api/v1/database/{pk}/sync_permissions/', 'POST'] as const
}

export function usePostApiV1DatabasePkSyncPermissionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.database>['sync_permissions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabasePkSyncPermissionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.database>['sync_permissions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.database>['sync_permissions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.database>['sync_permissions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['sync_permissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .database(params)
          .sync_permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatabasePkTableTableNameSchemaNameIndexKey(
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

export function useGetApiV1DatabasePkTableTableNameSchemaNameIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableTableNameSchemaNameIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkTableTableNameSchemaNameIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableTableNameSchemaNameIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkTableExtraTableNameSchemaNameIndexKey(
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

export function useGetApiV1DatabasePkTableExtraTableNameSchemaNameIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableExtraTableNameSchemaNameIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table_extra(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkTableExtraTableNameSchemaNameIndex<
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
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableExtraTableNameSchemaNameIndexKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.database>['table_extra']>>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table_extra(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkTableMetadataIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options: Parameters<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/table_metadata/', params, keyArgs] as const
}

export function useGetApiV1DatabasePkTableMetadataIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableMetadataIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table_metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkTableMetadataIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableMetadataIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table_metadata.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkTableMetadataExtraIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/table_metadata/extra/', params, keyArgs] as const
}

export function useGetApiV1DatabasePkTableMetadataExtraIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableMetadataExtraIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table_metadata.extra.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkTableMetadataExtraIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTableMetadataExtraIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.database>['table_metadata']['extra']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .database(params)
          .table_metadata.extra.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatabasePkTablesIndexKey(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.database>['tables']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/database/{pk}/tables/', params, keyArgs] as const
}

export function useGetApiV1DatabasePkTablesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['tables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTablesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatabasePkTablesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.database>['tables']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatabasePkTablesIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['tables']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.database(params).tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatabasePkUploadIndexKey() {
  return ['api', '/api/v1/database/{pk}/upload/', 'POST'] as const
}

export function usePostApiV1DatabasePkUploadIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabasePkUploadIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.database>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .database(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatabasePkValidateSqlIndexKey() {
  return ['api', '/api/v1/database/{pk}/validate_sql/', 'POST'] as const
}

export function usePostApiV1DatabasePkValidateSqlIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.database>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatabasePkValidateSqlIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.database>['validate_sql']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.database>['validate_sql']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .database(params)
          .validate_sql.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetIndexKey(
  options?: Parameters<typeof client.api.v1.dataset.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/', keyArgs] as const
}

export function useGetApiV1DatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.dataset.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatasetIndexKey() {
  return ['api', '/api/v1/dataset/', 'POST'] as const
}

export function usePostApiV1DatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.dataset.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.dataset.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.dataset.post>[0]
        options?: Parameters<typeof client.api.v1.dataset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.dataset.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DatasetIndexKey() {
  return ['api', '/api/v1/dataset/', 'DELETE'] as const
}

export function useDeleteApiV1DatasetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.dataset.delete>[0]
      options?: Parameters<typeof client.api.v1.dataset.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DatasetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.dataset.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.dataset.delete>[0]
        options?: Parameters<typeof client.api.v1.dataset.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.dataset.delete>[0]
            options?: Parameters<typeof client.api.v1.dataset.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetInfoKey(
  options?: Parameters<typeof client.api.v1.dataset._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/_info', keyArgs] as const
}

export function useGetApiV1DatasetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.dataset._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatasetDistinctColumnNameKey(
  params: Parameters<typeof client.api.v1.dataset.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/distinct/{column_name}', params, keyArgs] as const
}

export function useGetApiV1DatasetDistinctColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset.distinct>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset.distinct>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetDistinctColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.distinct(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetDistinctColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset.distinct>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset.distinct>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetDistinctColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.distinct(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatasetDuplicateKey() {
  return ['api', '/api/v1/dataset/duplicate', 'POST'] as const
}

export function usePostApiV1DatasetDuplicate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.duplicate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.duplicate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.dataset.duplicate.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.duplicate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetDuplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.duplicate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.dataset.duplicate.post>[0]
        options?: Parameters<typeof client.api.v1.dataset.duplicate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.dataset.duplicate.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.duplicate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset.duplicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetExportIndexKey(
  options?: Parameters<typeof client.api.v1.dataset.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/export/', keyArgs] as const
}

export function useGetApiV1DatasetExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatasetGetOrCreateIndexKey() {
  return ['api', '/api/v1/dataset/get_or_create/', 'POST'] as const
}

export function usePostApiV1DatasetGetOrCreateIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.get_or_create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.get_or_create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.dataset.get_or_create.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.get_or_create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetGetOrCreateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.get_or_create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.dataset.get_or_create.post>[0]
        options?: Parameters<typeof client.api.v1.dataset.get_or_create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.dataset.get_or_create.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.get_or_create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset.get_or_create.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatasetImportIndexKey() {
  return ['api', '/api/v1/dataset/import/', 'POST'] as const
}

export function usePostApiV1DatasetImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.dataset.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.dataset.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.dataset.import.post>[0]
      options?: Parameters<typeof client.api.v1.dataset.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetImportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.dataset.import.post>[0]
        options?: Parameters<typeof client.api.v1.dataset.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.dataset.import.post>[0]
            options?: Parameters<typeof client.api.v1.dataset.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.dataset.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1DatasetRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatasetRelatedObjectsIndexKey(
  options?: Parameters<typeof client.api.v1.dataset.related_objects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/related_objects/', keyArgs] as const
}

export function useGetApiV1DatasetRelatedObjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset.related_objects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetRelatedObjectsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.related_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetRelatedObjectsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.dataset.related_objects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetRelatedObjectsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.related_objects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset.related_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DatasetWarmUpCacheKey() {
  return ['api', '/api/v1/dataset/warm_up_cache', 'PUT'] as const
}

export function usePutApiV1DatasetWarmUpCache<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.dataset.warm_up_cache.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.dataset.warm_up_cache.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[0]
      options?: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DatasetWarmUpCacheKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.dataset.warm_up_cache.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[0]
        options?: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[0]
            options?: Parameters<typeof client.api.v1.dataset.warm_up_cache.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset.warm_up_cache.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetIdOrUuidKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/{id_or_uuid}', params, keyArgs] as const
}

export function useGetApiV1DatasetIdOrUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetIdOrUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetIdOrUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetIdOrUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatasetIdOrUuidRelatedObjectsKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{id_or_uuid}/related_objects', params] as const
}

export function useGetApiV1DatasetIdOrUuidRelatedObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetIdOrUuidRelatedObjectsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .related_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetIdOrUuidRelatedObjects<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetIdOrUuidRelatedObjectsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['related_objects']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .related_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DatasetPkKey() {
  return ['api', '/api/v1/dataset/{pk}', 'PUT'] as const
}

export function usePutApiV1DatasetPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DatasetPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DatasetPkKey() {
  return ['api', '/api/v1/dataset/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1DatasetPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DatasetPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.dataset(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DatasetPkColumnColumnIdKey() {
  return ['api', '/api/v1/dataset/{pk}/column/{column_id}', 'DELETE'] as const
}

export function useDeleteApiV1DatasetPkColumnColumnId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['column']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DatasetPkColumnColumnIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['column']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .column(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetPkDrillInfoIndexKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{pk}/drill_info/', params] as const
}

export function useGetApiV1DatasetPkDrillInfoIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetPkDrillInfoIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).drill_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetPkDrillInfoIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetPkDrillInfoIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['drill_info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).drill_info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1DatasetPkMetricMetricIdKey() {
  return ['api', '/api/v1/dataset/{pk}/metric/{metric_id}', 'DELETE'] as const
}

export function useDeleteApiV1DatasetPkMetricMetricId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['metric']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DatasetPkMetricMetricIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['metric']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .metric(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatasetPkPartitionMappingPreviewIndexKey() {
  return ['api', '/api/v1/dataset/{pk}/partition_mapping/preview/', 'POST'] as const
}

export function usePostApiV1DatasetPkPartitionMappingPreviewIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetPkPartitionMappingPreviewIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.dataset>['partition_mapping']['preview']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .partition_mapping.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1DatasetPkRefreshKey() {
  return ['api', '/api/v1/dataset/{pk}/refresh', 'PUT'] as const
}

export function usePutApiV1DatasetPkRefresh<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DatasetPkRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['refresh']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .refresh.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetUuidStrActivityIndexKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.dataset>['activity']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/dataset/{uuid_str}/activity/', params, keyArgs] as const
}

export function useGetApiV1DatasetUuidStrActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidStrActivityIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetUuidStrActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['activity']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidStrActivityIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['activity']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatasetUuidStrVersionsIndexKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{uuid_str}/versions/', params] as const
}

export function useGetApiV1DatasetUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetUuidStrVersionsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidStrVersionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.dataset(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatasetUuidStrVersionsVersionUuidStrIndexKey(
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

export function useGetApiV1DatasetUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidStrVersionsVersionUuidStrIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetUuidStrVersionsVersionUuidStrIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidStrVersionsVersionUuidStrIndexKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .versions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatasetUuidStrVersionsVersionUuidStrRestoreKey() {
  return ['api', '/api/v1/dataset/{uuid_str}/versions/{version_uuid_str}/restore', 'POST'] as const
}

export function usePostApiV1DatasetUuidStrVersionsVersionUuidStrRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.dataset>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetUuidStrVersionsVersionUuidStrRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.dataset>['versions']>['restore']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .versions(params2)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatasetUuidPurgeKey() {
  return ['api', '/api/v1/dataset/{uuid}/purge', 'POST'] as const
}

export function usePostApiV1DatasetUuidPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetUuidPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .purge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasetUuidPurgeImpactKey(
  params: Parameters<typeof client.api.v1.dataset>[0],
) {
  return ['api', '/api/v1/dataset/{uuid}/purge-impact', params] as const
}

export function useGetApiV1DatasetUuidPurgeImpact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidPurgeImpactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dataset(params)
          ['purge-impact'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasetUuidPurgeImpact<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasetUuidPurgeImpactKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['purge-impact']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .dataset(params)
          ['purge-impact'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatasetUuidRestoreKey() {
  return ['api', '/api/v1/dataset/{uuid}/restore', 'POST'] as const
}

export function usePostApiV1DatasetUuidRestore<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['restore']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.dataset>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasetUuidRestoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.dataset>['restore']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.dataset>['restore']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .dataset(params)
          .restore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DatasourceIndexKey(
  options?: Parameters<typeof client.api.v1.datasource.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/datasource/', keyArgs] as const
}

export function useGetApiV1DatasourceIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.datasource.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.datasource.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.datasource.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasourceIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.datasource.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.datasource.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasourceIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.datasource.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.datasource.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.datasource.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasourceIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.datasource.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.datasource.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatasourceDatasourceTypeDatasourceIdKey(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
) {
  return ['api', '/api/v1/datasource/{datasource_type}/{datasource_id}', params, params2] as const
}

export function useGetApiV1DatasourceDatasourceTypeDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasourceDatasourceTypeDatasourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.datasource(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasourceDatasourceTypeDatasourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasourceDatasourceTypeDatasourceIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.datasource(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexKey(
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

export function useGetApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndex<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .datasource(params)(params2)
          .column(params3)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndex<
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
  options?: {
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['column']>['values']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DatasourceDatasourceTypeDatasourceIdColumnColumnNameValuesIndexKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .datasource(params)(params2)
          .column(params3)
          .values.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdCompatibleKey() {
  return ['api', '/api/v1/datasource/{datasource_type}/{datasource_id}/compatible', 'POST'] as const
}

export function usePostApiV1DatasourceDatasourceTypeDatasourceIdCompatible<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasourceDatasourceTypeDatasourceIdCompatibleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['compatible']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .datasource(params)(params2)
          .compatible.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdQueryKey() {
  return ['api', '/api/v1/datasource/{datasource_type}/{datasource_id}/query', 'POST'] as const
}

export function usePostApiV1DatasourceDatasourceTypeDatasourceIdQuery<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DatasourceDatasourceTypeDatasourceIdQueryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['query']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .datasource(params)(params2)
          .query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexKey() {
  return [
    'api',
    '/api/v1/datasource/{datasource_type}/{datasource_id}/validate_expression/',
    'POST',
  ] as const
}

export function usePostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndex<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.datasource>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.datasource>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiV1DatasourceDatasourceTypeDatasourceIdValidateExpressionIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.datasource>>['validate_expression']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .datasource(params)(params2)
          .validate_expression.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1EmbeddedDashboardUuidKey(
  params: Parameters<typeof client.api.v1.embedded_dashboard>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/embedded_dashboard/{uuid}', params, keyArgs] as const
}

export function useGetApiV1EmbeddedDashboardUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.embedded_dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmbeddedDashboardUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.embedded_dashboard(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1EmbeddedDashboardUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.embedded_dashboard>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1EmbeddedDashboardUuidKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.embedded_dashboard>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.embedded_dashboard(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ExploreIndexKey(
  options?: Parameters<typeof client.api.v1.explore.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/explore/', keyArgs] as const
}

export function useGetApiV1ExploreIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.explore.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExploreIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.explore.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExploreIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.explore.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExploreIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.explore.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.explore.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ExploreFormDataKey() {
  return ['api', '/api/v1/explore/form_data', 'POST'] as const
}

export function usePostApiV1ExploreFormData<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.form_data.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.explore.form_data.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.explore.form_data.post>[0]
      options?: Parameters<typeof client.api.v1.explore.form_data.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExploreFormDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.explore.form_data.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.explore.form_data.post>[0]
        options?: Parameters<typeof client.api.v1.explore.form_data.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.explore.form_data.post>[0]
            options?: Parameters<typeof client.api.v1.explore.form_data.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.explore.form_data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ExploreFormDataKeyKey(
  params: Parameters<typeof client.api.v1.explore.form_data>[0],
) {
  return ['api', '/api/v1/explore/form_data/{key}', params] as const
}

export function useGetApiV1ExploreFormDataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExploreFormDataKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.explore.form_data(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExploreFormDataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExploreFormDataKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.explore.form_data(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ExploreFormDataKeyKey() {
  return ['api', '/api/v1/explore/form_data/{key}', 'PUT'] as const
}

export function usePutApiV1ExploreFormDataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ExploreFormDataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.explore
          .form_data(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ExploreFormDataKeyKey() {
  return ['api', '/api/v1/explore/form_data/{key}', 'DELETE'] as const
}

export function useDeleteApiV1ExploreFormDataKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.form_data>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ExploreFormDataKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.form_data>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.explore.form_data>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.explore
          .form_data(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ExplorePermalinkKey() {
  return ['api', '/api/v1/explore/permalink', 'POST'] as const
}

export function usePostApiV1ExplorePermalink<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.explore.permalink.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.explore.permalink.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.explore.permalink.post>[0]
      options?: Parameters<typeof client.api.v1.explore.permalink.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExplorePermalinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.explore.permalink.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.explore.permalink.post>[0]
        options?: Parameters<typeof client.api.v1.explore.permalink.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.explore.permalink.post>[0]
            options?: Parameters<typeof client.api.v1.explore.permalink.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.explore.permalink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ExplorePermalinkKeyKey(
  params: Parameters<typeof client.api.v1.explore.permalink>[0],
) {
  return ['api', '/api/v1/explore/permalink/{key}', params] as const
}

export function useGetApiV1ExplorePermalinkKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.permalink>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.explore.permalink>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExplorePermalinkKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.explore.permalink(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExplorePermalinkKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.explore.permalink>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.explore.permalink>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExplorePermalinkKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.explore.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.explore.permalink(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LogIndexKey(options?: Parameters<typeof client.api.v1.log.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log/', keyArgs] as const
}

export function useGetApiV1LogIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.log.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LogIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LogIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.log.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LogIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.log.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LogIndexKey() {
  return ['api', '/api/v1/log/', 'POST'] as const
}

export function usePostApiV1LogIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.log.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.log.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.log.post>[0]
      options?: Parameters<typeof client.api.v1.log.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LogIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.log.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.log.post>[0]
        options?: Parameters<typeof client.api.v1.log.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.log.post>[0]
            options?: Parameters<typeof client.api.v1.log.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.log.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LogRecentActivityIndexKey(
  options?: Parameters<typeof client.api.v1.log.recent_activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log/recent_activity/', keyArgs] as const
}

export function useGetApiV1LogRecentActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.log.recent_activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LogRecentActivityIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.log.recent_activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LogRecentActivityIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.log.recent_activity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LogRecentActivityIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.log.recent_activity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.log.recent_activity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LogPkKey(
  params: Parameters<typeof client.api.v1.log>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.log>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/log/{pk}', params, keyArgs] as const
}

export function useGetApiV1LogPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.log>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.log>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LogPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.log(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LogPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.log>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.log>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LogPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.log>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.log(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MeIndexKey() {
  return ['api', '/api/v1/me/'] as const
}

export function useGetApiV1MeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MeIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MeIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1MeIndexKey() {
  return ['api', '/api/v1/me/', 'PUT'] as const
}

export function usePutApiV1MeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.me.put>[0]
      options?: Parameters<typeof client.api.v1.me.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1MeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.me.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.me.put>[0]
        options?: Parameters<typeof client.api.v1.me.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.me.put>[0]
            options?: Parameters<typeof client.api.v1.me.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.me.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1MeApiKeyScopesIndexKey() {
  return ['api', '/api/v1/me/api_key_scopes/'] as const
}

export function useGetApiV1MeApiKeyScopesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.me.api_key_scopes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MeApiKeyScopesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.api_key_scopes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MeApiKeyScopesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.me.api_key_scopes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1MeApiKeyScopesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.me.api_key_scopes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.api_key_scopes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MeRolesIndexKey() {
  return ['api', '/api/v1/me/roles/'] as const
}

export function useGetApiV1MeRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.me.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MeRolesIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MeRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.me.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MeRolesIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.me.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.me.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1MenuIndexKey() {
  return ['api', '/api/v1/menu/'] as const
}

export function useGetApiV1MenuIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.menu.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.menu.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MenuIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.menu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1MenuIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.menu.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.menu.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1MenuIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.menu.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.menu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1QueryIndexKey(options?: Parameters<typeof client.api.v1.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/', keyArgs] as const
}

export function useGetApiV1QueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1QueryDistinctColumnNameKey(
  params: Parameters<typeof client.api.v1.query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/distinct/{column_name}', params, keyArgs] as const
}

export function useGetApiV1QueryDistinctColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query.distinct>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.query.distinct>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryDistinctColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.distinct(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QueryDistinctColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query.distinct>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.query.distinct>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryDistinctColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.distinct(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1QueryRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.query.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1QueryRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.query.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QueryRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.query.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1QueryStopKey() {
  return ['api', '/api/v1/query/stop', 'POST'] as const
}

export function usePostApiV1QueryStop<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.query.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.query.stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.query.stop.post>[0]
      options?: Parameters<typeof client.api.v1.query.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1QueryStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.query.stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.query.stop.post>[0]
        options?: Parameters<typeof client.api.v1.query.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.query.stop.post>[0]
            options?: Parameters<typeof client.api.v1.query.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.query.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1QueryUpdatedSinceKey(
  options?: Parameters<typeof client.api.v1.query.updated_since.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/updated_since', keyArgs] as const
}

export function useGetApiV1QueryUpdatedSince<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.query.updated_since.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryUpdatedSinceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.updated_since.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QueryUpdatedSince<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.query.updated_since.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryUpdatedSinceKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.query.updated_since.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query.updated_since.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1QueryPkKey(
  params: Parameters<typeof client.api.v1.query>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/query/{pk}', params, keyArgs] as const
}

export function useGetApiV1QueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.query>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.query>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.query>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QueryPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.query>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.query(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ReportIndexKey(
  options?: Parameters<typeof client.api.v1.report.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/', keyArgs] as const
}

export function useGetApiV1ReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.report.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ReportIndexKey() {
  return ['api', '/api/v1/report/', 'POST'] as const
}

export function usePostApiV1ReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.report.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.report.post>[0]
      options?: Parameters<typeof client.api.v1.report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.report.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.report.post>[0]
        options?: Parameters<typeof client.api.v1.report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.report.post>[0]
            options?: Parameters<typeof client.api.v1.report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.report.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ReportIndexKey() {
  return ['api', '/api/v1/report/', 'DELETE'] as const
}

export function useDeleteApiV1ReportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.report.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.report.delete>[0]
      options?: Parameters<typeof client.api.v1.report.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ReportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.report.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.report.delete>[0]
        options?: Parameters<typeof client.api.v1.report.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.report.delete>[0]
            options?: Parameters<typeof client.api.v1.report.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.report.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ReportInfoKey(
  options?: Parameters<typeof client.api.v1.report._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/_info', keyArgs] as const
}

export function useGetApiV1ReportInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.report._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.report._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.report._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.report._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ReportConfigurationIndexKey() {
  return ['api', '/api/v1/report/configuration/'] as const
}

export function useGetApiV1ReportConfigurationIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportConfigurationIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportConfigurationIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportConfigurationIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ReportConfigurationIndexKey() {
  return ['api', '/api/v1/report/configuration/', 'PUT'] as const
}

export function usePutApiV1ReportConfigurationIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.configuration.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.configuration.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.report.configuration.put>[0]
      options?: Parameters<typeof client.api.v1.report.configuration.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ReportConfigurationIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.configuration.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.report.configuration.put>[0]
        options?: Parameters<typeof client.api.v1.report.configuration.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.report.configuration.put>[0]
            options?: Parameters<typeof client.api.v1.report.configuration.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.report.configuration.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ReportRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.report.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1ReportRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.report.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.report.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ReportSlackChannelsIndexKey(
  options?: Parameters<typeof client.api.v1.report.slack_channels.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/slack_channels/', keyArgs] as const
}

export function useGetApiV1ReportSlackChannelsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.slack_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportSlackChannelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.slack_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportSlackChannelsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.slack_channels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportSlackChannelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.slack_channels.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.slack_channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ReportSubscribeKey() {
  return ['api', '/api/v1/report/subscribe', 'POST'] as const
}

export function usePostApiV1ReportSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.report.subscribe.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.subscribe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.report.subscribe.post>[0]
      options?: Parameters<typeof client.api.v1.report.subscribe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportSubscribeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.subscribe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.report.subscribe.post>[0]
        options?: Parameters<typeof client.api.v1.report.subscribe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.report.subscribe.post>[0]
            options?: Parameters<typeof client.api.v1.report.subscribe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.report.subscribe.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ReportTeamsDestinationsIndexKey() {
  return ['api', '/api/v1/report/teams_destinations/'] as const
}

export function useGetApiV1ReportTeamsDestinationsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.teams_destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportTeamsDestinationsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.teams_destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportTeamsDestinationsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.report.teams_destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportTeamsDestinationsIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.report.teams_destinations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report.teams_destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ReportPkKey(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/{pk}', params, keyArgs] as const
}

export function useGetApiV1ReportPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.report>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.report>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ReportPkKey() {
  return ['api', '/api/v1/report/{pk}', 'PUT'] as const
}

export function usePutApiV1ReportPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.report>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.report>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ReportPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.report>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.report>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.report>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.report>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.report(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ReportPkKey() {
  return ['api', '/api/v1/report/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1ReportPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ReportPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.report>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.report(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportPkExecuteKey() {
  return ['api', '/api/v1/report/{pk}/execute', 'POST'] as const
}

export function usePostApiV1ReportPkExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['execute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportPkExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.report>['execute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .report(params)
          .execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ReportPkLogIndexKey(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.report>['log']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/{pk}/log/', params, keyArgs] as const
}

export function useGetApiV1ReportPkLogIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.report>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportPkLogIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report(params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportPkLogIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.report>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportPkLogIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.report>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report(params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ReportPkLogLogIdKey(
  params: Parameters<typeof client.api.v1.report>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.report>['log']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/report/{pk}/log/{log_id}', params, params2, keyArgs] as const
}

export function useGetApiV1ReportPkLogLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.report>['log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportPkLogLogIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report(params).log(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ReportPkLogLogId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.report>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.report>['log']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ReportPkLogLogIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.report>['log']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.report(params).log(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RowlevelsecurityIndexKey(
  options?: Parameters<typeof client.api.v1.rowlevelsecurity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/', keyArgs] as const
}

export function useGetApiV1RowlevelsecurityIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.rowlevelsecurity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RowlevelsecurityIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.rowlevelsecurity.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RowlevelsecurityIndexKey() {
  return ['api', '/api/v1/rowlevelsecurity/', 'POST'] as const
}

export function usePostApiV1RowlevelsecurityIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.rowlevelsecurity.post>[0]
      options?: Parameters<typeof client.api.v1.rowlevelsecurity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RowlevelsecurityIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.rowlevelsecurity.post>[0]
        options?: Parameters<typeof client.api.v1.rowlevelsecurity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.rowlevelsecurity.post>[0]
            options?: Parameters<typeof client.api.v1.rowlevelsecurity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.rowlevelsecurity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1RowlevelsecurityIndexKey() {
  return ['api', '/api/v1/rowlevelsecurity/', 'DELETE'] as const
}

export function useDeleteApiV1RowlevelsecurityIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[0]
      options?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RowlevelsecurityIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[0]
        options?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[0]
            options?: Parameters<typeof client.api.v1.rowlevelsecurity.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.rowlevelsecurity.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RowlevelsecurityInfoKey(
  options?: Parameters<typeof client.api.v1.rowlevelsecurity._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/_info', keyArgs] as const
}

export function useGetApiV1RowlevelsecurityInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.rowlevelsecurity._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RowlevelsecurityInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.rowlevelsecurity._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.rowlevelsecurity._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RowlevelsecurityRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.rowlevelsecurity.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1RowlevelsecurityRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity
          .related(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RowlevelsecurityRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity
          .related(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RowlevelsecurityPkKey(
  params: Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/rowlevelsecurity/{pk}', params, keyArgs] as const
}

export function useGetApiV1RowlevelsecurityPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RowlevelsecurityPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RowlevelsecurityPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.rowlevelsecurity(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1RowlevelsecurityPkKey() {
  return ['api', '/api/v1/rowlevelsecurity/{pk}', 'PUT'] as const
}

export function usePutApiV1RowlevelsecurityPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1RowlevelsecurityPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .rowlevelsecurity(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1RowlevelsecurityPkKey() {
  return ['api', '/api/v1/rowlevelsecurity/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1RowlevelsecurityPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.rowlevelsecurity>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RowlevelsecurityPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.rowlevelsecurity>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .rowlevelsecurity(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SavedQueryIndexKey(
  options?: Parameters<typeof client.api.v1.saved_query.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/', keyArgs] as const
}

export function useGetApiV1SavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.saved_query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.saved_query.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SavedQueryIndexKey() {
  return ['api', '/api/v1/saved_query/', 'POST'] as const
}

export function usePostApiV1SavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.saved_query.post>[0]
      options?: Parameters<typeof client.api.v1.saved_query.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SavedQueryIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.saved_query.post>[0]
        options?: Parameters<typeof client.api.v1.saved_query.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.saved_query.post>[0]
            options?: Parameters<typeof client.api.v1.saved_query.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.saved_query.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SavedQueryIndexKey() {
  return ['api', '/api/v1/saved_query/', 'DELETE'] as const
}

export function useDeleteApiV1SavedQueryIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.saved_query.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.saved_query.delete>[0]
      options?: Parameters<typeof client.api.v1.saved_query.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SavedQueryIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.saved_query.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.saved_query.delete>[0]
        options?: Parameters<typeof client.api.v1.saved_query.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.saved_query.delete>[0]
            options?: Parameters<typeof client.api.v1.saved_query.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.saved_query.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SavedQueryInfoKey(
  options?: Parameters<typeof client.api.v1.saved_query._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/_info', keyArgs] as const
}

export function useGetApiV1SavedQueryInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.saved_query._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SavedQueryInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.saved_query._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.saved_query._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SavedQueryDistinctColumnNameKey(
  params: Parameters<typeof client.api.v1.saved_query.distinct>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/distinct/{column_name}', params, keyArgs] as const
}

export function useGetApiV1SavedQueryDistinctColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query.distinct>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryDistinctColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.distinct(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SavedQueryDistinctColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query.distinct>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryDistinctColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.distinct>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.distinct(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SavedQueryExportIndexKey(
  options?: Parameters<typeof client.api.v1.saved_query.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/export/', keyArgs] as const
}

export function useGetApiV1SavedQueryExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.saved_query.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SavedQueryExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.saved_query.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.saved_query.export.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SavedQueryImportIndexKey() {
  return ['api', '/api/v1/saved_query/import/', 'POST'] as const
}

export function usePostApiV1SavedQueryImportIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.saved_query.import.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.saved_query.import.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.saved_query.import.post>[0]
      options?: Parameters<typeof client.api.v1.saved_query.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SavedQueryImportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.saved_query.import.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.saved_query.import.post>[0]
        options?: Parameters<typeof client.api.v1.saved_query.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.saved_query.import.post>[0]
            options?: Parameters<typeof client.api.v1.saved_query.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.saved_query.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SavedQueryRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.saved_query.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1SavedQueryRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SavedQueryRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SavedQueryPkKey(
  params: Parameters<typeof client.api.v1.saved_query>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/saved_query/{pk}', params, keyArgs] as const
}

export function useGetApiV1SavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SavedQueryPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.saved_query(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SavedQueryPkKey() {
  return ['api', '/api/v1/saved_query/{pk}', 'PUT'] as const
}

export function usePutApiV1SavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SavedQueryPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.saved_query(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SavedQueryPkKey() {
  return ['api', '/api/v1/saved_query/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SavedQueryPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.saved_query>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SavedQueryPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.saved_query>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.saved_query>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .saved_query(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityCsrfTokenIndexKey() {
  return ['api', '/api/v1/security/csrf_token/'] as const
}

export function useGetApiV1SecurityCsrfTokenIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.csrf_token.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityCsrfTokenIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.csrf_token.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityCsrfTokenIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.csrf_token.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityCsrfTokenIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.csrf_token.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.csrf_token.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityGroupsIndexKey(
  options?: Parameters<typeof client.api.v1.security.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/groups/', keyArgs] as const
}

export function useGetApiV1SecurityGroupsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityGroupsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.groups.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SecurityGroupsIndexKey() {
  return ['api', '/api/v1/security/groups/', 'POST'] as const
}

export function usePostApiV1SecurityGroupsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.groups.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.security.groups.post>[0]
      options?: Parameters<typeof client.api.v1.security.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityGroupsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.groups.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.security.groups.post>[0]
        options?: Parameters<typeof client.api.v1.security.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.security.groups.post>[0]
            options?: Parameters<typeof client.api.v1.security.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityGroupsInfoKey(
  options?: Parameters<typeof client.api.v1.security.groups._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/groups/_info', keyArgs] as const
}

export function useGetApiV1SecurityGroupsInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.groups._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityGroupsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.groups._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityGroupsInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.groups._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityGroupsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.groups._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.groups._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityGroupsPkKey(
  params: Parameters<typeof client.api.v1.security.groups>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/groups/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecurityGroupsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityGroupsPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityGroupsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityGroupsPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SecurityGroupsPkKey() {
  return ['api', '/api/v1/security/groups/{pk}', 'PUT'] as const
}

export function usePutApiV1SecurityGroupsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecurityGroupsPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .groups(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SecurityGroupsPkKey() {
  return ['api', '/api/v1/security/groups/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SecurityGroupsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecurityGroupsPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .groups(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SecurityGuestTokenIndexKey() {
  return ['api', '/api/v1/security/guest_token/', 'POST'] as const
}

export function usePostApiV1SecurityGuestTokenIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.guest_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.guest_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.security.guest_token.post>[0]
      options?: Parameters<typeof client.api.v1.security.guest_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityGuestTokenIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.guest_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.security.guest_token.post>[0]
        options?: Parameters<typeof client.api.v1.security.guest_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.security.guest_token.post>[0]
            options?: Parameters<typeof client.api.v1.security.guest_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.guest_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SecurityLoginKey() {
  return ['api', '/api/v1/security/login', 'POST'] as const
}

export function usePostApiV1SecurityLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.security.login.post>[0]
      options?: Parameters<typeof client.api.v1.security.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityLoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.login.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.security.login.post>[0]
        options?: Parameters<typeof client.api.v1.security.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.security.login.post>[0]
            options?: Parameters<typeof client.api.v1.security.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SecurityPasswordRecoveryIndexKey() {
  return ['api', '/api/v1/security/password_recovery/', 'POST'] as const
}

export function usePostApiV1SecurityPasswordRecoveryIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.password_recovery.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.password_recovery.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.security.password_recovery.post>[0]
      options?: Parameters<typeof client.api.v1.security.password_recovery.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityPasswordRecoveryIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.password_recovery.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.security.password_recovery.post>[0]
        options?: Parameters<typeof client.api.v1.security.password_recovery.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.security.password_recovery.post>[0]
            options?: Parameters<typeof client.api.v1.security.password_recovery.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.password_recovery.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SecurityPasswordRecoveryResetIndexKey() {
  return ['api', '/api/v1/security/password_recovery/reset/', 'POST'] as const
}

export function usePostApiV1SecurityPasswordRecoveryResetIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.password_recovery.reset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.password_recovery.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[0]
      options?: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityPasswordRecoveryResetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.password_recovery.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[0]
        options?: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[0]
            options?: Parameters<typeof client.api.v1.security.password_recovery.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.password_recovery.reset.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityPermissionsResourcesIndexKey(
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions-resources/', keyArgs] as const
}

export function useGetApiV1SecurityPermissionsResourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsResourcesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security['permissions-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityPermissionsResourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsResourcesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security['permissions-resources'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SecurityPermissionsResourcesIndexKey() {
  return ['api', '/api/v1/security/permissions-resources/', 'POST'] as const
}

export function usePostApiV1SecurityPermissionsResourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[0]
      options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityPermissionsResourcesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[0]
        options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api.v1.security)['permissions-resources']['post']>[0]
            options?: Parameters<
              (typeof client.api.v1.security)['permissions-resources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security['permissions-resources'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityPermissionsResourcesInfoKey(
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions-resources/_info', keyArgs] as const
}

export function useGetApiV1SecurityPermissionsResourcesInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsResourcesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security['permissions-resources']._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityPermissionsResourcesInfo<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsResourcesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']['_info']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security['permissions-resources']._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityPermissionsResourcesPkKey(
  params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: Parameters<
    ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions-resources/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecurityPermissionsResourcesPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsResourcesPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security['permissions-resources'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityPermissionsResourcesPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsResourcesPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security['permissions-resources'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SecurityPermissionsResourcesPkKey() {
  return ['api', '/api/v1/security/permissions-resources/{pk}', 'PUT'] as const
}

export function usePutApiV1SecurityPermissionsResourcesPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecurityPermissionsResourcesPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security['permissions-resources'](params).put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SecurityPermissionsResourcesPkKey() {
  return ['api', '/api/v1/security/permissions-resources/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SecurityPermissionsResourcesPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.v1.security)['permissions-resources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecurityPermissionsResourcesPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.api.v1.security)['permissions-resources']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security['permissions-resources'](
          params,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityPermissionsIndexKey(
  options?: Parameters<typeof client.api.v1.security.permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions/', keyArgs] as const
}

export function useGetApiV1SecurityPermissionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityPermissionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityPermissionsInfoKey(
  options?: Parameters<typeof client.api.v1.security.permissions._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions/_info', keyArgs] as const
}

export function useGetApiV1SecurityPermissionsInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.permissions._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.permissions._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityPermissionsInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.permissions._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.permissions._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.permissions._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityPermissionsPkKey(
  params: Parameters<typeof client.api.v1.security.permissions>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.permissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/permissions/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecurityPermissionsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityPermissionsPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityPermissionsPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SecurityRefreshKey() {
  return ['api', '/api/v1/security/refresh', 'POST'] as const
}

export function usePostApiV1SecurityRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.security.refresh.post>[0]
      options?: Parameters<typeof client.api.v1.security.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.security.refresh.post>[0]
        options?: Parameters<typeof client.api.v1.security.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.security.refresh.post>[0]
            options?: Parameters<typeof client.api.v1.security.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityResourcesIndexKey(
  options?: Parameters<typeof client.api.v1.security.resources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/resources/', keyArgs] as const
}

export function useGetApiV1SecurityResourcesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityResourcesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityResourcesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.resources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.resources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityResourcesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.resources.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.resources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SecurityResourcesIndexKey() {
  return ['api', '/api/v1/security/resources/', 'POST'] as const
}

export function usePostApiV1SecurityResourcesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.resources.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.security.resources.post>[0]
      options?: Parameters<typeof client.api.v1.security.resources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityResourcesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.resources.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.security.resources.post>[0]
        options?: Parameters<typeof client.api.v1.security.resources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.security.resources.post>[0]
            options?: Parameters<typeof client.api.v1.security.resources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.resources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityResourcesInfoKey(
  options?: Parameters<typeof client.api.v1.security.resources._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/resources/_info', keyArgs] as const
}

export function useGetApiV1SecurityResourcesInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.resources._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityResourcesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.resources._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityResourcesInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.resources._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityResourcesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.resources._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.resources._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityResourcesPkKey(
  params: Parameters<typeof client.api.v1.security.resources>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/resources/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecurityResourcesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityResourcesPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityResourcesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.resources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityResourcesPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.resources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SecurityResourcesPkKey() {
  return ['api', '/api/v1/security/resources/{pk}', 'PUT'] as const
}

export function usePutApiV1SecurityResourcesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecurityResourcesPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .resources(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SecurityResourcesPkKey() {
  return ['api', '/api/v1/security/resources/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SecurityResourcesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.resources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecurityResourcesPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.resources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.resources>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .resources(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityRolesIndexKey(
  options?: Parameters<typeof client.api.v1.security.roles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/', keyArgs] as const
}

export function useGetApiV1SecurityRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.roles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SecurityRolesIndexKey() {
  return ['api', '/api/v1/security/roles/', 'POST'] as const
}

export function usePostApiV1SecurityRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.security.roles.post>[0]
      options?: Parameters<typeof client.api.v1.security.roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityRolesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.roles.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.security.roles.post>[0]
        options?: Parameters<typeof client.api.v1.security.roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.security.roles.post>[0]
            options?: Parameters<typeof client.api.v1.security.roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityRolesInfoKey(
  options?: Parameters<typeof client.api.v1.security.roles._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/_info', keyArgs] as const
}

export function useGetApiV1SecurityRolesInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.roles._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityRolesInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.roles._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.roles._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityRolesSearchIndexKey(
  options?: Parameters<typeof client.api.v1.security.roles.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/search/', keyArgs] as const
}

export function useGetApiV1SecurityRolesSearchIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.roles.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesSearchIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityRolesSearchIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.roles.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesSearchIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.roles.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityRolesPkKey(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/roles/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecurityRolesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityRolesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SecurityRolesPkKey() {
  return ['api', '/api/v1/security/roles/{pk}', 'PUT'] as const
}

export function usePutApiV1SecurityRolesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecurityRolesPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .roles(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SecurityRolesPkKey() {
  return ['api', '/api/v1/security/roles/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SecurityRolesPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecurityRolesPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .roles(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SecurityRolesRoleIdGroupsKey() {
  return ['api', '/api/v1/security/roles/{role_id}/groups', 'PUT'] as const
}

export function usePutApiV1SecurityRolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecurityRolesRoleIdGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.security.roles>['groups']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.roles>['groups']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .roles(params)
          .groups.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SecurityRolesRoleIdPermissionsKey() {
  return ['api', '/api/v1/security/roles/{role_id}/permissions', 'POST'] as const
}

export function usePostApiV1SecurityRolesRoleIdPermissions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.security.roles>['permissions']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityRolesRoleIdPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['permissions']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.security.roles>['permissions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.security.roles>['permissions']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.roles>['permissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .roles(params)
          .permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityRolesRoleIdPermissionsIndexKey(
  params: Parameters<typeof client.api.v1.security.roles>[0],
) {
  return ['api', '/api/v1/security/roles/{role_id}/permissions/', params] as const
}

export function useGetApiV1SecurityRolesRoleIdPermissionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesRoleIdPermissionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security
          .roles(params)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityRolesRoleIdPermissionsIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityRolesRoleIdPermissionsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security
          .roles(params)
          .permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SecurityRolesRoleIdUsersKey() {
  return ['api', '/api/v1/security/roles/{role_id}/users', 'PUT'] as const
}

export function usePutApiV1SecurityRolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['users']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecurityRolesRoleIdUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.roles>['users']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.roles>['users']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .roles(params)
          .users.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecuritySubjectIndexKey(
  options?: Parameters<typeof client.api.v1.security.subject.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/subject/', keyArgs] as const
}

export function useGetApiV1SecuritySubjectIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.subject.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.subject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecuritySubjectIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.subject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecuritySubjectIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.subject.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.subject.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecuritySubjectIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.subject.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.subject.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecuritySubjectInfoKey(
  options?: Parameters<typeof client.api.v1.security.subject._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/subject/_info', keyArgs] as const
}

export function useGetApiV1SecuritySubjectInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.subject._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecuritySubjectInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.subject._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecuritySubjectInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.subject._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecuritySubjectInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.subject._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.subject._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecuritySubjectPkKey(
  params: Parameters<typeof client.api.v1.security.subject>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.subject>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/subject/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecuritySubjectPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.subject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.subject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecuritySubjectPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.subject(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecuritySubjectPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.subject>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.subject>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecuritySubjectPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.subject>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.subject(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityUserRegistrationsIndexKey(
  options?: Parameters<typeof client.api.v1.security.user_registrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/user_registrations/', keyArgs] as const
}

export function useGetApiV1SecurityUserRegistrationsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.user_registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUserRegistrationsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.user_registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityUserRegistrationsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.user_registrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUserRegistrationsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.user_registrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.user_registrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityUserRegistrationsInfoKey(
  options?: Parameters<typeof client.api.v1.security.user_registrations._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/user_registrations/_info', keyArgs] as const
}

export function useGetApiV1SecurityUserRegistrationsInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.user_registrations._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUserRegistrationsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security.user_registrations._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityUserRegistrationsInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.user_registrations._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUserRegistrationsInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.user_registrations._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.v1.security.user_registrations._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityUserRegistrationsPkKey(
  params: Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/user_registrations/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecurityUserRegistrationsPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUserRegistrationsPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security
          .user_registrations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityUserRegistrationsPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUserRegistrationsPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security
          .user_registrations(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1SecurityUserRegistrationsPkKey() {
  return ['api', '/api/v1/security/user_registrations/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SecurityUserRegistrationsPk<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.user_registrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.security.user_registrations>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecurityUserRegistrationsPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.user_registrations>['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.security.user_registrations>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.security.user_registrations>['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.user_registrations>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .user_registrations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityUsersIndexKey(
  options?: Parameters<typeof client.api.v1.security.users.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/users/', keyArgs] as const
}

export function useGetApiV1SecurityUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUsersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUsersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.users.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SecurityUsersIndexKey() {
  return ['api', '/api/v1/security/users/', 'POST'] as const
}

export function usePostApiV1SecurityUsersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.security.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.security.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.security.users.post>[0]
      options?: Parameters<typeof client.api.v1.security.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SecurityUsersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.users.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.security.users.post>[0]
        options?: Parameters<typeof client.api.v1.security.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.security.users.post>[0]
            options?: Parameters<typeof client.api.v1.security.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SecurityUsersInfoKey(
  options?: Parameters<typeof client.api.v1.security.users._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/users/_info', keyArgs] as const
}

export function useGetApiV1SecurityUsersInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.users._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUsersInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.users._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityUsersInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.security.users._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUsersInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.security.users._info.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.users._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SecurityUsersPkKey(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.security.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/security/users/{pk}', params, keyArgs] as const
}

export function useGetApiV1SecurityUsersPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUsersPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SecurityUsersPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.security.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SecurityUsersPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.security.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SecurityUsersPkKey() {
  return ['api', '/api/v1/security/users/{pk}', 'PUT'] as const
}

export function usePutApiV1SecurityUsersPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SecurityUsersPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .users(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SecurityUsersPkKey() {
  return ['api', '/api/v1/security/users/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SecurityUsersPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecurityUsersPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.security.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .users(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SecurityUsersPkSessionsKey() {
  return ['api', '/api/v1/security/users/{pk}/sessions', 'DELETE'] as const
}

export function useDeleteApiV1SecurityUsersPkSessions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.security.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.security.users>['sessions']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SecurityUsersPkSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.security.users>['sessions']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.security.users>['sessions']['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.security.users>['sessions']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.security.users>['sessions']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.security
          .users(params)
          .sessions.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SemanticLayerIndexKey() {
  return ['api', '/api/v1/semantic_layer/'] as const
}

export function useGetApiV1SemanticLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.semantic_layer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SemanticLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.semantic_layer.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SemanticLayerIndexKey() {
  return ['api', '/api/v1/semantic_layer/', 'POST'] as const
}

export function usePostApiV1SemanticLayerIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_layer.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.semantic_layer.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.semantic_layer.post>[0]
      options?: Parameters<typeof client.api.v1.semantic_layer.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SemanticLayerIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.semantic_layer.post>[0]
        options?: Parameters<typeof client.api.v1.semantic_layer.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.semantic_layer.post>[0]
            options?: Parameters<typeof client.api.v1.semantic_layer.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.semantic_layer.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SemanticLayerConnectionsIndexKey(
  options?: Parameters<typeof client.api.v1.semantic_layer.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/semantic_layer/connections/', keyArgs] as const
}

export function useGetApiV1SemanticLayerConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.semantic_layer.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SemanticLayerConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.semantic_layer.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SemanticLayerSchemaConfigurationKey() {
  return ['api', '/api/v1/semantic_layer/schema/configuration', 'POST'] as const
}

export function usePostApiV1SemanticLayerSchemaConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.schema.configuration.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.schema.configuration.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[0]
      options?: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SemanticLayerSchemaConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.schema.configuration.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[0]
        options?: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[0]
            options?: Parameters<typeof client.api.v1.semantic_layer.schema.configuration.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.semantic_layer.schema.configuration.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SemanticLayerTypesKey() {
  return ['api', '/api/v1/semantic_layer/types'] as const
}

export function useGetApiV1SemanticLayerTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.semantic_layer.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SemanticLayerTypes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.semantic_layer.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerTypesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_layer.types.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SemanticLayerUuidKey(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
) {
  return ['api', '/api/v1/semantic_layer/{uuid}', params] as const
}

export function useGetApiV1SemanticLayerUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SemanticLayerUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticLayerUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.semantic_layer(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SemanticLayerUuidKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}', 'PUT'] as const
}

export function usePutApiV1SemanticLayerUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SemanticLayerUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .semantic_layer(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SemanticLayerUuidKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}', 'DELETE'] as const
}

export function useDeleteApiV1SemanticLayerUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SemanticLayerUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .semantic_layer(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SemanticLayerUuidClearCacheKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}/clear_cache', 'POST'] as const
}

export function usePostApiV1SemanticLayerUuidClearCache<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SemanticLayerUuidClearCacheKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['clear_cache']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .semantic_layer(params)
          .clear_cache.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SemanticLayerUuidSchemaRuntimeKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}/schema/runtime', 'POST'] as const
}

export function usePostApiV1SemanticLayerUuidSchemaRuntime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SemanticLayerUuidSchemaRuntimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['schema']['runtime']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .semantic_layer(params)
          .schema.runtime.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SemanticLayerUuidViewsKey() {
  return ['api', '/api/v1/semantic_layer/{uuid}/views', 'POST'] as const
}

export function usePostApiV1SemanticLayerUuidViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_layer>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SemanticLayerUuidViewsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.semantic_layer>['views']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.semantic_layer>['views']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .semantic_layer(params)
          .views.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SemanticViewIndexKey() {
  return ['api', '/api/v1/semantic_view/', 'POST'] as const
}

export function usePostApiV1SemanticViewIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_view.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.semantic_view.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.semantic_view.post>[0]
      options?: Parameters<typeof client.api.v1.semantic_view.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SemanticViewIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_view.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.semantic_view.post>[0]
        options?: Parameters<typeof client.api.v1.semantic_view.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.semantic_view.post>[0]
            options?: Parameters<typeof client.api.v1.semantic_view.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.semantic_view.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SemanticViewIndexKey() {
  return ['api', '/api/v1/semantic_view/', 'DELETE'] as const
}

export function useDeleteApiV1SemanticViewIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.semantic_view.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.semantic_view.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.semantic_view.delete>[0]
      options?: Parameters<typeof client.api.v1.semantic_view.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SemanticViewIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.semantic_view.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.semantic_view.delete>[0]
        options?: Parameters<typeof client.api.v1.semantic_view.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.semantic_view.delete>[0]
            options?: Parameters<typeof client.api.v1.semantic_view.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.semantic_view.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1SemanticViewPkKey() {
  return ['api', '/api/v1/semantic_view/{pk}', 'PUT'] as const
}

export function usePutApiV1SemanticViewPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_view>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SemanticViewPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.semantic_view(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SemanticViewPkKey() {
  return ['api', '/api/v1/semantic_view/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1SemanticViewPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_view>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SemanticViewPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .semantic_view(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SemanticViewPkStructureKey(
  params: Parameters<typeof client.api.v1.semantic_view>[0],
) {
  return ['api', '/api/v1/semantic_view/{pk}/structure', params] as const
}

export function useGetApiV1SemanticViewPkStructure<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticViewPkStructureKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .semantic_view(params)
          .structure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SemanticViewPkStructure<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.semantic_view>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SemanticViewPkStructureKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.semantic_view>['structure']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .semantic_view(params)
          .structure.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SqllabIndexKey() {
  return ['api', '/api/v1/sqllab/'] as const
}

export function useGetApiV1SqllabIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.sqllab.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SqllabIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SqllabIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.sqllab.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SqllabIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SqllabEstimateIndexKey() {
  return ['api', '/api/v1/sqllab/estimate/', 'POST'] as const
}

export function usePostApiV1SqllabEstimateIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.estimate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.estimate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.sqllab.estimate.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.estimate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SqllabEstimateIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.sqllab.estimate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.sqllab.estimate.post>[0]
        options?: Parameters<typeof client.api.v1.sqllab.estimate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.sqllab.estimate.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.estimate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.sqllab.estimate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SqllabExecuteIndexKey() {
  return ['api', '/api/v1/sqllab/execute/', 'POST'] as const
}

export function usePostApiV1SqllabExecuteIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.execute.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.execute.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.sqllab.execute.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.execute.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SqllabExecuteIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.sqllab.execute.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.sqllab.execute.post>[0]
        options?: Parameters<typeof client.api.v1.sqllab.execute.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.sqllab.execute.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.execute.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.sqllab.execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SqllabExportClientIdIndexKey(
  params: Parameters<typeof client.api.v1.sqllab.export>[0],
) {
  return ['api', '/api/v1/sqllab/export/{client_id}/', params] as const
}

export function useGetApiV1SqllabExportClientIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sqllab.export>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.sqllab.export>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SqllabExportClientIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.export(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SqllabExportClientIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sqllab.export>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.sqllab.export>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SqllabExportClientIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.export>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.export(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SqllabExportStreamingIndexKey() {
  return ['api', '/api/v1/sqllab/export_streaming/', 'POST'] as const
}

export function usePostApiV1SqllabExportStreamingIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.sqllab.export_streaming.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.export_streaming.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SqllabExportStreamingIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.sqllab.export_streaming.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[0]
        options?: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.export_streaming.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.sqllab.export_streaming.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SqllabFormatSqlIndexKey() {
  return ['api', '/api/v1/sqllab/format_sql/', 'POST'] as const
}

export function usePostApiV1SqllabFormatSqlIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.format_sql.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.format_sql.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.sqllab.format_sql.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.format_sql.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SqllabFormatSqlIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.sqllab.format_sql.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.sqllab.format_sql.post>[0]
        options?: Parameters<typeof client.api.v1.sqllab.format_sql.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.sqllab.format_sql.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.format_sql.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.sqllab.format_sql.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SqllabPermalinkKey() {
  return ['api', '/api/v1/sqllab/permalink', 'POST'] as const
}

export function usePostApiV1SqllabPermalink<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.permalink.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.sqllab.permalink.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.sqllab.permalink.post>[0]
      options?: Parameters<typeof client.api.v1.sqllab.permalink.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SqllabPermalinkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.sqllab.permalink.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.sqllab.permalink.post>[0]
        options?: Parameters<typeof client.api.v1.sqllab.permalink.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.sqllab.permalink.post>[0]
            options?: Parameters<typeof client.api.v1.sqllab.permalink.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.sqllab.permalink.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SqllabPermalinkKeyKey(
  params: Parameters<typeof client.api.v1.sqllab.permalink>[0],
) {
  return ['api', '/api/v1/sqllab/permalink/{key}', params] as const
}

export function useGetApiV1SqllabPermalinkKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sqllab.permalink>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SqllabPermalinkKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.permalink(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SqllabPermalinkKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.sqllab.permalink>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SqllabPermalinkKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.sqllab.permalink>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.permalink(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SqllabResultsIndexKey(
  options?: Parameters<typeof client.api.v1.sqllab.results.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/sqllab/results/', keyArgs] as const
}

export function useGetApiV1SqllabResultsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.sqllab.results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SqllabResultsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SqllabResultsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.sqllab.results.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SqllabResultsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.sqllab.results.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.sqllab.results.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TagIndexKey(options?: Parameters<typeof client.api.v1.tag.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/', keyArgs] as const
}

export function useGetApiV1TagIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tag.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TagIndexKey() {
  return ['api', '/api/v1/tag/', 'POST'] as const
}

export function usePostApiV1TagIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tag.post>[0]
      options?: Parameters<typeof client.api.v1.tag.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TagIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tag.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tag.post>[0]
        options?: Parameters<typeof client.api.v1.tag.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tag.post>[0]
            options?: Parameters<typeof client.api.v1.tag.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tag.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TagIndexKey() {
  return ['api', '/api/v1/tag/', 'DELETE'] as const
}

export function useDeleteApiV1TagIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.tag.delete>[0]
      options?: Parameters<typeof client.api.v1.tag.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TagIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tag.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.tag.delete>[0]
        options?: Parameters<typeof client.api.v1.tag.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.tag.delete>[0]
            options?: Parameters<typeof client.api.v1.tag.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tag.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TagInfoKey(options?: Parameters<typeof client.api.v1.tag._info.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/_info', keyArgs] as const
}

export function useGetApiV1TagInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tag._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TagBulkCreateKey() {
  return ['api', '/api/v1/tag/bulk_create', 'POST'] as const
}

export function usePostApiV1TagBulkCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.bulk_create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.tag.bulk_create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tag.bulk_create.post>[0]
      options?: Parameters<typeof client.api.v1.tag.bulk_create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TagBulkCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tag.bulk_create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tag.bulk_create.post>[0]
        options?: Parameters<typeof client.api.v1.tag.bulk_create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tag.bulk_create.post>[0]
            options?: Parameters<typeof client.api.v1.tag.bulk_create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tag.bulk_create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TagFavoriteStatusIndexKey(
  options?: Parameters<typeof client.api.v1.tag.favorite_status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/favorite_status/', keyArgs] as const
}

export function useGetApiV1TagFavoriteStatusIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag.favorite_status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagFavoriteStatusIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.favorite_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagFavoriteStatusIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag.favorite_status.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagFavoriteStatusIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tag.favorite_status.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.favorite_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TagGetObjectsIndexKey(
  options?: Parameters<typeof client.api.v1.tag.get_objects.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/get_objects/', keyArgs] as const
}

export function useGetApiV1TagGetObjectsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag.get_objects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagGetObjectsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.get_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagGetObjectsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tag.get_objects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagGetObjectsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tag.get_objects.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.get_objects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TagRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.tag.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1TagRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.tag.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.tag.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TagObjectTypeObjectIdIndexKey() {
  return ['api', '/api/v1/tag/{object_type}/{object_id}/', 'POST'] as const
}

export function usePostApiV1TagObjectTypeObjectIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tag>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TagObjectTypeObjectIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tag(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TagObjectTypeObjectIdTagIndexKey() {
  return ['api', '/api/v1/tag/{object_type}/{object_id}/{tag}/', 'DELETE'] as const
}

export function useDeleteApiV1TagObjectTypeObjectIdTagIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.tag>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.api.v1.tag>>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TagObjectTypeObjectIdTagIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<ReturnType<typeof client.api.v1.tag>>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tag(params)(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TagPkKey(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tag/{pk}', params, keyArgs] as const
}

export function useGetApiV1TagPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.tag>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagPkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tag(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TagPkKey() {
  return ['api', '/api/v1/tag/{pk}', 'PUT'] as const
}

export function usePutApiV1TagPk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TagPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tag(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TagPkKey() {
  return ['api', '/api/v1/tag/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1TagPk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TagPkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tag(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TagPkFavoritesIndexKey() {
  return ['api', '/api/v1/tag/{pk}/favorites/', 'POST'] as const
}

export function usePostApiV1TagPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TagPkFavoritesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tag(params)
          .favorites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TagPkFavoritesIndexKey() {
  return ['api', '/api/v1/tag/{pk}/favorites/', 'DELETE'] as const
}

export function useDeleteApiV1TagPkFavoritesIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tag>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TagPkFavoritesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.tag>['favorites']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .tag(params)
          .favorites.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ThemeIndexKey(options?: Parameters<typeof client.api.v1.theme.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/', keyArgs] as const
}

export function useGetApiV1ThemeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ThemeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ThemeIndexKey() {
  return ['api', '/api/v1/theme/', 'POST'] as const
}

export function usePostApiV1ThemeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.theme.post>[0]
      options?: Parameters<typeof client.api.v1.theme.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ThemeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.theme.post>[0]
        options?: Parameters<typeof client.api.v1.theme.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.theme.post>[0]
            options?: Parameters<typeof client.api.v1.theme.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.theme.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ThemeIndexKey() {
  return ['api', '/api/v1/theme/', 'DELETE'] as const
}

export function useDeleteApiV1ThemeIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.theme.delete>[0]
      options?: Parameters<typeof client.api.v1.theme.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ThemeIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.theme.delete>[0]
        options?: Parameters<typeof client.api.v1.theme.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.theme.delete>[0]
            options?: Parameters<typeof client.api.v1.theme.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.theme.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ThemeInfoKey(
  options?: Parameters<typeof client.api.v1.theme._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/_info', keyArgs] as const
}

export function useGetApiV1ThemeInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ThemeInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ThemeExportIndexKey(
  options?: Parameters<typeof client.api.v1.theme.export.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/export/', keyArgs] as const
}

export function useGetApiV1ThemeExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ThemeExportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme.export.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeExportIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.export.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ThemeImportIndexKey() {
  return ['api', '/api/v1/theme/import/', 'POST'] as const
}

export function usePostApiV1ThemeImportIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.theme.import.post>[0]
      options?: Parameters<typeof client.api.v1.theme.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ThemeImportIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.theme.import.post>[0]
        options?: Parameters<typeof client.api.v1.theme.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.theme.import.post>[0]
            options?: Parameters<typeof client.api.v1.theme.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.theme.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ThemeRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.theme.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.theme.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1ThemeRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.theme.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ThemeRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.theme.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemeRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ThemeSystemKey() {
  return ['api', '/api/v1/theme/system'] as const
}

export function useGetApiV1ThemeSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme.system.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ThemeSystemKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.system.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ThemeSystem<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.theme.system.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1ThemeSystemKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.theme.system.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme.system.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteApiV1ThemeUnsetSystemDarkKey() {
  return ['api', '/api/v1/theme/unset_system_dark', 'DELETE'] as const
}

export function useDeleteApiV1ThemeUnsetSystemDark<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.theme.unset_system_dark.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.theme.unset_system_dark.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[0]
      options?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ThemeUnsetSystemDarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.theme.unset_system_dark.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[0]
        options?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[0]
            options?: Parameters<typeof client.api.v1.theme.unset_system_dark.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.theme.unset_system_dark.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ThemeUnsetSystemDefaultKey() {
  return ['api', '/api/v1/theme/unset_system_default', 'DELETE'] as const
}

export function useDeleteApiV1ThemeUnsetSystemDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.theme.unset_system_default.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.theme.unset_system_default.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[0]
      options?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ThemeUnsetSystemDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.theme.unset_system_default.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[0]
        options?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[0]
            options?: Parameters<typeof client.api.v1.theme.unset_system_default.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.theme.unset_system_default.delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ThemePkKey(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.theme>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/theme/{pk}', params, keyArgs] as const
}

export function useGetApiV1ThemePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.theme>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemePkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ThemePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.theme>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ThemePkKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.theme(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ThemePkKey() {
  return ['api', '/api/v1/theme/{pk}', 'PUT'] as const
}

export function usePutApiV1ThemePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ThemePkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.theme>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.theme(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ThemePkKey() {
  return ['api', '/api/v1/theme/{pk}', 'DELETE'] as const
}

export function useDeleteApiV1ThemePk<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ThemePkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.theme>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.theme(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1ThemePkSetSystemDarkKey() {
  return ['api', '/api/v1/theme/{pk}/set_system_dark', 'PUT'] as const
}

export function usePutApiV1ThemePkSetSystemDark<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ThemePkSetSystemDarkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.theme>['set_system_dark']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .theme(params)
          .set_system_dark.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1ThemePkSetSystemDefaultKey() {
  return ['api', '/api/v1/theme/{pk}/set_system_default', 'PUT'] as const
}

export function usePutApiV1ThemePkSetSystemDefault<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.theme>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ThemePkSetSystemDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.theme>['set_system_default']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.api.v1.theme>['set_system_default']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.theme>['set_system_default']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .theme(params)
          .set_system_default.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UserUserIdAvatarPngKey(
  params: Parameters<typeof client.api.v1.user>[0],
) {
  return ['api', '/api/v1/user/{user_id}/avatar.png', params] as const
}

export function useGetApiV1UserUserIdAvatarPng<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UserUserIdAvatarPngKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.user(params)['avatar.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UserUserIdAvatarPng<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.user>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UserUserIdAvatarPngKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['avatar.png']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.user(params)['avatar.png'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WidgetIndexKey(
  options?: Parameters<typeof client.api.v1.widget.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/widget/', keyArgs] as const
}

export function useGetApiV1WidgetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.widget.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WidgetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.widget.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.widget.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WidgetIndexKey() {
  return ['api', '/api/v1/widget/', 'POST'] as const
}

export function usePostApiV1WidgetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.widget.post>[0]
      options?: Parameters<typeof client.api.v1.widget.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WidgetIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.widget.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.widget.post>[0]
        options?: Parameters<typeof client.api.v1.widget.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.widget.post>[0]
            options?: Parameters<typeof client.api.v1.widget.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.widget.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WidgetInfoKey(
  options?: Parameters<typeof client.api.v1.widget._info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/widget/_info', keyArgs] as const
}

export function useGetApiV1WidgetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.widget._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WidgetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.widget._info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetInfoKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.widget._info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget._info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WidgetRelatedColumnNameKey(
  params: Parameters<typeof client.api.v1.widget.related>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.widget.related>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/widget/related/{column_name}', params, keyArgs] as const
}

export function useGetApiV1WidgetRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.widget.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WidgetRelatedColumnName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget.related>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.widget.related>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetRelatedColumnNameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget.related>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget.related(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WidgetWidgetUuidKey(params: Parameters<typeof client.api.v1.widget>[0]) {
  return ['api', '/api/v1/widget/{widget_uuid}', params] as const
}

export function useGetApiV1WidgetWidgetUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.widget>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetWidgetUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WidgetWidgetUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.widget>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetWidgetUuidKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widget(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1WidgetWidgetUuidKey() {
  return ['api', '/api/v1/widget/{widget_uuid}', 'PUT'] as const
}

export function usePutApiV1WidgetWidgetUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1WidgetWidgetUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.widget>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.widget(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1WidgetWidgetUuidKey() {
  return ['api', '/api/v1/widget/{widget_uuid}', 'DELETE'] as const
}

export function useDeleteApiV1WidgetWidgetUuid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widget>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1WidgetWidgetUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widget>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.widget>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.widget(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WidgetsTypeWidgetTypeControlSchemaKey(
  params: Parameters<typeof client.api.v1.widgets.type>[0],
) {
  return ['api', '/api/v1/widgets/type/{widget_type}/control-schema', params] as const
}

export function useGetApiV1WidgetsTypeWidgetTypeControlSchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widgets.type>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetsTypeWidgetTypeControlSchemaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widgets
          .type(params)
          ['control-schema'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WidgetsTypeWidgetTypeControlSchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widgets.type>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WidgetsTypeWidgetTypeControlSchemaKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widgets
          .type(params)
          ['control-schema'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WidgetsTypeWidgetTypeControlSchemaKey() {
  return ['api', '/api/v1/widgets/type/{widget_type}/control-schema', 'POST'] as const
}

export function usePostApiV1WidgetsTypeWidgetTypeControlSchema<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widgets.type>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WidgetsTypeWidgetTypeControlSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.widgets.type>['control-schema']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.widgets
          .type(params)
          ['control-schema'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1WidgetsTypeWidgetTypeValidateKey() {
  return ['api', '/api/v1/widgets/type/{widget_type}/validate', 'POST'] as const
}

export function usePostApiV1WidgetsTypeWidgetTypeValidate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.widgets.type>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WidgetsTypeWidgetTypeValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[0]
        options?: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.widgets.type>['validate']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.api.v1.widgets.type>['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.widgets
          .type(params)
          .validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WidgetsTypesKey() {
  return ['api', '/api/v1/widgets/types'] as const
}

export function useGetApiV1WidgetsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.widgets.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WidgetsTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widgets.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WidgetsTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.widgets.types.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1WidgetsTypesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.widgets.types.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.widgets.types.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
