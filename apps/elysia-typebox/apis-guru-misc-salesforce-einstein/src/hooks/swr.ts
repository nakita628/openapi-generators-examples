import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2ApiusageKey() {
  return ['v2', '/v2/apiusage'] as const
}

export function useGetV2Apiusage<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apiusage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.apiusage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ApiusageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apiusage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Apiusage<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.apiusage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.apiusage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ApiusageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.apiusage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.apiusage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LanguageDatasetsKey(
  options?: Parameters<typeof client.v2.language.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/datasets', keyArgs] as const
}

export function useGetV2LanguageDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.language.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.language.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.language.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.language.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LanguageDatasetsUploadKey() {
  return ['v2', '/v2/language/datasets/upload', 'POST'] as const
}

export function usePostV2LanguageDatasetsUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.language.datasets.upload.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.language.datasets.upload.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.language.datasets.upload.post>[0]
      options?: Parameters<typeof client.v2.language.datasets.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LanguageDatasetsUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.language.datasets.upload.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.language.datasets.upload.post>[0]
        options?: Parameters<typeof client.v2.language.datasets.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.language.datasets.upload.post>[0]
            options?: Parameters<typeof client.v2.language.datasets.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language.datasets.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LanguageDatasetsUploadSyncKey() {
  return ['v2', '/v2/language/datasets/upload/sync', 'POST'] as const
}

export function usePostV2LanguageDatasetsUploadSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.language.datasets.upload.sync.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.language.datasets.upload.sync.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.language.datasets.upload.sync.post>[0]
      options?: Parameters<typeof client.v2.language.datasets.upload.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LanguageDatasetsUploadSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.language.datasets.upload.sync.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.language.datasets.upload.sync.post>[0]
        options?: Parameters<typeof client.v2.language.datasets.upload.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.language.datasets.upload.sync.post>[0]
            options?: Parameters<typeof client.v2.language.datasets.upload.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language.datasets.upload.sync.post(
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

export function getGetV2LanguageDatasetsDatasetIdKey(
  params: Parameters<typeof client.v2.language.datasets>[0],
) {
  return ['v2', '/v2/language/datasets/{datasetId}', params] as const
}

export function useGetV2LanguageDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2LanguageDatasetsDatasetIdKey() {
  return ['v2', '/v2/language/datasets/{datasetId}', 'DELETE'] as const
}

export function useDeleteV2LanguageDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2LanguageDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.language.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language
          .datasets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LanguageDatasetsDatasetIdExamplesKey(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.datasets>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/datasets/{datasetId}/examples', params, keyArgs] as const
}

export function useGetV2LanguageDatasetsDatasetIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['examples']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsDatasetIdExamplesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language
          .datasets(params)
          .examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageDatasetsDatasetIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['examples']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsDatasetIdExamplesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language
          .datasets(params)
          .examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LanguageDatasetsDatasetIdModelsKey(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.datasets>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/datasets/{datasetId}/models', params, keyArgs] as const
}

export function useGetV2LanguageDatasetsDatasetIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsDatasetIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.datasets(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageDatasetsDatasetIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.datasets>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDatasetsDatasetIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.datasets(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2LanguageDatasetsDatasetIdUploadKey() {
  return ['v2', '/v2/language/datasets/{datasetId}/upload', 'PUT'] as const
}

export function usePutV2LanguageDatasetsDatasetIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['upload']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['upload']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2LanguageDatasetsDatasetIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.datasets>['upload']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.language.datasets>['upload']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language
          .datasets(params)
          .upload.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LanguageDeletionIdKey(
  params: Parameters<typeof client.v2.language.deletion>[0],
) {
  return ['v2', '/v2/language/deletion/{id}', params] as const
}

export function useGetV2LanguageDeletionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.deletion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.deletion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDeletionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.deletion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageDeletionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.deletion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.deletion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageDeletionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.deletion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LanguageExamplesKey(
  options?: Parameters<typeof client.v2.language.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/examples', keyArgs] as const
}

export function useGetV2LanguageExamples<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.examples.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.examples.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.language.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.language.examples.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageExamples<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.examples.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.examples.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.language.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.language.examples.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LanguageFeedbackKey() {
  return ['v2', '/v2/language/feedback', 'POST'] as const
}

export function usePostV2LanguageFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.language.feedback.post>[0]
      options?: Parameters<typeof client.v2.language.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LanguageFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.language.feedback.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.language.feedback.post>[0]
        options?: Parameters<typeof client.v2.language.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.language.feedback.post>[0]
            options?: Parameters<typeof client.v2.language.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LanguageIntentKey() {
  return ['v2', '/v2/language/intent', 'POST'] as const
}

export function usePostV2LanguageIntent<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.intent.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.intent.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.language.intent.post>[0]
      options?: Parameters<typeof client.v2.language.intent.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LanguageIntentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.language.intent.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.language.intent.post>[0]
        options?: Parameters<typeof client.v2.language.intent.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.language.intent.post>[0]
            options?: Parameters<typeof client.v2.language.intent.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language.intent.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LanguageModelsModelIdKey(
  params: Parameters<typeof client.v2.language.models>[0],
) {
  return ['v2', '/v2/language/models/{modelId}', params] as const
}

export function useGetV2LanguageModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2LanguageModelsModelIdKey() {
  return ['v2', '/v2/language/models/{modelId}', 'DELETE'] as const
}

export function useDeleteV2LanguageModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2LanguageModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.language.models>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language
          .models(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LanguageModelsModelIdLcKey(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.language.models>['lc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/language/models/{modelId}/lc', params, keyArgs] as const
}

export function useGetV2LanguageModelsModelIdLc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.models>['lc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageModelsModelIdLcKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.models(params).lc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageModelsModelIdLc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.models>['lc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageModelsModelIdLcKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.models(params).lc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2LanguageRetrainKey() {
  return ['v2', '/v2/language/retrain', 'POST'] as const
}

export function usePostV2LanguageRetrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.retrain.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.retrain.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.language.retrain.post>[0]
      options?: Parameters<typeof client.v2.language.retrain.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LanguageRetrainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.language.retrain.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.language.retrain.post>[0]
        options?: Parameters<typeof client.v2.language.retrain.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.language.retrain.post>[0]
            options?: Parameters<typeof client.v2.language.retrain.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language.retrain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LanguageSentimentKey() {
  return ['v2', '/v2/language/sentiment', 'POST'] as const
}

export function usePostV2LanguageSentiment<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.sentiment.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.sentiment.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.language.sentiment.post>[0]
      options?: Parameters<typeof client.v2.language.sentiment.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LanguageSentimentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.language.sentiment.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.language.sentiment.post>[0]
        options?: Parameters<typeof client.v2.language.sentiment.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.language.sentiment.post>[0]
            options?: Parameters<typeof client.v2.language.sentiment.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language.sentiment.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2LanguageTrainKey() {
  return ['v2', '/v2/language/train', 'POST'] as const
}

export function usePostV2LanguageTrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.language.train.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.language.train.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.language.train.post>[0]
      options?: Parameters<typeof client.v2.language.train.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2LanguageTrainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.language.train.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.language.train.post>[0]
        options?: Parameters<typeof client.v2.language.train.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.language.train.post>[0]
            options?: Parameters<typeof client.v2.language.train.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.language.train.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2LanguageTrainModelIdKey(
  params: Parameters<typeof client.v2.language.train>[0],
) {
  return ['v2', '/v2/language/train/{modelId}', params] as const
}

export function useGetV2LanguageTrainModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.train>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.train>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageTrainModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.train(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LanguageTrainModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.language.train>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.language.train>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LanguageTrainModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.language.train>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.language.train(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2Oauth2TokenKey() {
  return ['v2', '/v2/oauth2/token', 'POST'] as const
}

export function usePostV2Oauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth2.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.oauth2.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.oauth2.token.post>[0]
      options?: Parameters<typeof client.v2.oauth2.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2Oauth2TokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.oauth2.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.oauth2.token.post>[0]
        options?: Parameters<typeof client.v2.oauth2.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.oauth2.token.post>[0]
            options?: Parameters<typeof client.v2.oauth2.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.oauth2.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2Oauth2TokensTokenKey() {
  return ['v2', '/v2/oauth2/tokens/{token}', 'DELETE'] as const
}

export function useDeleteV2Oauth2TokensToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.oauth2.tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.oauth2.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.oauth2.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2Oauth2TokensTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.oauth2.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.oauth2.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.oauth2.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2VisionBulkfeedbackKey() {
  return ['v2', '/v2/vision/bulkfeedback', 'PUT'] as const
}

export function usePutV2VisionBulkfeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.bulkfeedback.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.bulkfeedback.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.bulkfeedback.put>[0]
      options?: Parameters<typeof client.v2.vision.bulkfeedback.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2VisionBulkfeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.vision.bulkfeedback.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.bulkfeedback.put>[0]
        options?: Parameters<typeof client.v2.vision.bulkfeedback.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.bulkfeedback.put>[0]
            options?: Parameters<typeof client.v2.vision.bulkfeedback.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.bulkfeedback.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionDatasetsKey(
  options?: Parameters<typeof client.v2.vision.datasets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/datasets', keyArgs] as const
}

export function useGetV2VisionDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.vision.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.vision.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2VisionDatasetsKey() {
  return ['v2', '/v2/vision/datasets', 'POST'] as const
}

export function usePostV2VisionDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.datasets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.datasets.post>[0]
      options?: Parameters<typeof client.v2.vision.datasets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vision.datasets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.datasets.post>[0]
        options?: Parameters<typeof client.v2.vision.datasets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.datasets.post>[0]
            options?: Parameters<typeof client.v2.vision.datasets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VisionDatasetsUploadKey() {
  return ['v2', '/v2/vision/datasets/upload', 'POST'] as const
}

export function usePostV2VisionDatasetsUpload<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.vision.datasets.upload.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.vision.datasets.upload.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.datasets.upload.post>[0]
      options?: Parameters<typeof client.v2.vision.datasets.upload.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionDatasetsUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.vision.datasets.upload.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.datasets.upload.post>[0]
        options?: Parameters<typeof client.v2.vision.datasets.upload.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.datasets.upload.post>[0]
            options?: Parameters<typeof client.v2.vision.datasets.upload.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.datasets.upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VisionDatasetsUploadSyncKey() {
  return ['v2', '/v2/vision/datasets/upload/sync', 'POST'] as const
}

export function usePostV2VisionDatasetsUploadSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.vision.datasets.upload.sync.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.vision.datasets.upload.sync.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[0]
      options?: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionDatasetsUploadSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.vision.datasets.upload.sync.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[0]
        options?: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[0]
            options?: Parameters<typeof client.v2.vision.datasets.upload.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.datasets.upload.sync.post(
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

export function getGetV2VisionDatasetsDatasetIdKey(
  params: Parameters<typeof client.v2.vision.datasets>[0],
) {
  return ['v2', '/v2/vision/datasets/{datasetId}', params] as const
}

export function useGetV2VisionDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2VisionDatasetsDatasetIdKey() {
  return ['v2', '/v2/vision/datasets/{datasetId}', 'DELETE'] as const
}

export function useDeleteV2VisionDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2VisionDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision
          .datasets(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionDatasetsDatasetIdExamplesKey(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/datasets/{datasetId}/examples', params, keyArgs] as const
}

export function useGetV2VisionDatasetsDatasetIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsDatasetIdExamplesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets(params).examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionDatasetsDatasetIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsDatasetIdExamplesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets(params).examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2VisionDatasetsDatasetIdExamplesKey() {
  return ['v2', '/v2/vision/datasets/{datasetId}/examples', 'POST'] as const
}

export function usePostV2VisionDatasetsDatasetIdExamples<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionDatasetsDatasetIdExamplesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.vision.datasets>['examples']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.vision.datasets>['examples']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision
          .datasets(params)
          .examples.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionDatasetsDatasetIdModelsKey(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/datasets/{datasetId}/models', params, keyArgs] as const
}

export function useGetV2VisionDatasetsDatasetIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsDatasetIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionDatasetsDatasetIdModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDatasetsDatasetIdModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.datasets(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2VisionDatasetsDatasetIdUploadKey() {
  return ['v2', '/v2/vision/datasets/{datasetId}/upload', 'PUT'] as const
}

export function usePutV2VisionDatasetsDatasetIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2VisionDatasetsDatasetIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.vision.datasets>['upload']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision
          .datasets(params)
          .upload.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionDeletionIdKey(
  params: Parameters<typeof client.v2.vision.deletion>[0],
) {
  return ['v2', '/v2/vision/deletion/{id}', params] as const
}

export function useGetV2VisionDeletionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.deletion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.deletion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDeletionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.deletion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionDeletionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.deletion>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.deletion>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionDeletionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.deletion>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.deletion(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2VisionDetectKey() {
  return ['v2', '/v2/vision/detect', 'POST'] as const
}

export function usePostV2VisionDetect<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.detect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.detect.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.detect.post>[0]
      options?: Parameters<typeof client.v2.vision.detect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionDetectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vision.detect.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.detect.post>[0]
        options?: Parameters<typeof client.v2.vision.detect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.detect.post>[0]
            options?: Parameters<typeof client.v2.vision.detect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.detect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionExamplesKey(
  options?: Parameters<typeof client.v2.vision.examples.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/examples', keyArgs] as const
}

export function useGetV2VisionExamples<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.examples.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.examples.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.vision.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.vision.examples.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionExamples<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.examples.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.examples.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.vision.examples.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionExamplesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.vision.examples.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.examples.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2VisionFeedbackKey() {
  return ['v2', '/v2/vision/feedback', 'POST'] as const
}

export function usePostV2VisionFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.feedback.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.feedback.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.feedback.post>[0]
      options?: Parameters<typeof client.v2.vision.feedback.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vision.feedback.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.feedback.post>[0]
        options?: Parameters<typeof client.v2.vision.feedback.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.feedback.post>[0]
            options?: Parameters<typeof client.v2.vision.feedback.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.feedback.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionModelsModelIdKey(
  params: Parameters<typeof client.v2.vision.models>[0],
) {
  return ['v2', '/v2/vision/models/{modelId}', params] as const
}

export function useGetV2VisionModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2VisionModelsModelIdKey() {
  return ['v2', '/v2/vision/models/{modelId}', 'DELETE'] as const
}

export function useDeleteV2VisionModelsModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2VisionModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.vision.models>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.models(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionModelsModelIdLcKey(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: Parameters<ReturnType<typeof client.v2.vision.models>['lc']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/vision/models/{modelId}/lc', params, keyArgs] as const
}

export function useGetV2VisionModelsModelIdLc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['lc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionModelsModelIdLcKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.models(params).lc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionModelsModelIdLc<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.models>['lc']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionModelsModelIdLcKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.models>['lc']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.models(params).lc.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2VisionOcrKey() {
  return ['v2', '/v2/vision/ocr', 'POST'] as const
}

export function usePostV2VisionOcr<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.ocr.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.ocr.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.ocr.post>[0]
      options?: Parameters<typeof client.v2.vision.ocr.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionOcrKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vision.ocr.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.ocr.post>[0]
        options?: Parameters<typeof client.v2.vision.ocr.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.ocr.post>[0]
            options?: Parameters<typeof client.v2.vision.ocr.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.ocr.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VisionPredictKey() {
  return ['v2', '/v2/vision/predict', 'POST'] as const
}

export function usePostV2VisionPredict<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.predict.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.predict.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.predict.post>[0]
      options?: Parameters<typeof client.v2.vision.predict.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionPredictKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vision.predict.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.predict.post>[0]
        options?: Parameters<typeof client.v2.vision.predict.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.predict.post>[0]
            options?: Parameters<typeof client.v2.vision.predict.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.predict.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VisionRetrainKey() {
  return ['v2', '/v2/vision/retrain', 'POST'] as const
}

export function usePostV2VisionRetrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.retrain.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.retrain.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.retrain.post>[0]
      options?: Parameters<typeof client.v2.vision.retrain.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionRetrainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vision.retrain.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.retrain.post>[0]
        options?: Parameters<typeof client.v2.vision.retrain.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.retrain.post>[0]
            options?: Parameters<typeof client.v2.vision.retrain.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.retrain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2VisionTrainKey() {
  return ['v2', '/v2/vision/train', 'POST'] as const
}

export function usePostV2VisionTrain<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.vision.train.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.vision.train.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.vision.train.post>[0]
      options?: Parameters<typeof client.v2.vision.train.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2VisionTrainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.vision.train.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.vision.train.post>[0]
        options?: Parameters<typeof client.v2.vision.train.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.vision.train.post>[0]
            options?: Parameters<typeof client.v2.vision.train.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.vision.train.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2VisionTrainModelIdKey(
  params: Parameters<typeof client.v2.vision.train>[0],
) {
  return ['v2', '/v2/vision/train/{modelId}', params] as const
}

export function useGetV2VisionTrainModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.train>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.train>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionTrainModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.train(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2VisionTrainModelId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.vision.train>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.vision.train>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2VisionTrainModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.vision.train>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.vision.train(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
