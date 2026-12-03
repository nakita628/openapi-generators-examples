import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPutV1AddressesRecognizeKey() {
  return ['v1', '/v1/addresses/recognize', 'PUT'] as const
}

export function usePutV1AddressesRecognize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.addresses.recognize.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.addresses.recognize.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.addresses.recognize.put>[0]
      options?: Parameters<typeof client.v1.addresses.recognize.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AddressesRecognizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.addresses.recognize.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.addresses.recognize.put>[0]
        options?: Parameters<typeof client.v1.addresses.recognize.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.addresses.recognize.put>[0]
            options?: Parameters<typeof client.v1.addresses.recognize.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.addresses.recognize.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AddressesValidateKey() {
  return ['v1', '/v1/addresses/validate', 'POST'] as const
}

export function usePostV1AddressesValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.addresses.validate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.addresses.validate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.addresses.validate.post>[0]
      options?: Parameters<typeof client.v1.addresses.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AddressesValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.addresses.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.addresses.validate.post>[0]
        options?: Parameters<typeof client.v1.addresses.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.addresses.validate.post>[0]
            options?: Parameters<typeof client.v1.addresses.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.addresses.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BatchesKey(options?: Parameters<typeof client.v1.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches', keyArgs] as const
}

export function useGetV1Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BatchesKey() {
  return ['v1', '/v1/batches', 'POST'] as const
}

export function usePostV1Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.batches.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.batches.post>[0]
      options?: Parameters<typeof client.v1.batches.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.batches.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.batches.post>[0]
        options?: Parameters<typeof client.v1.batches.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.batches.post>[0]
            options?: Parameters<typeof client.v1.batches.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BatchesExternalBatchIdExternalBatchIdKey(
  params: Parameters<typeof client.v1.batches.external_batch_id>[0],
) {
  return ['v1', '/v1/batches/external_batch_id/{external_batch_id}', params] as const
}

export function useGetV1BatchesExternalBatchIdExternalBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches.external_batch_id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batches.external_batch_id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesExternalBatchIdExternalBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches.external_batch_id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BatchesExternalBatchIdExternalBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches.external_batch_id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batches.external_batch_id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesExternalBatchIdExternalBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches.external_batch_id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches.external_batch_id(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1BatchesBatchIdKey(params: Parameters<typeof client.v1.batches>[0]) {
  return ['v1', '/v1/batches/{batch_id}', params] as const
}

export function useGetV1BatchesBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BatchesBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesBatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1BatchesBatchIdKey() {
  return ['v1', '/v1/batches/{batch_id}', 'PUT'] as const
}

export function usePutV1BatchesBatchId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1BatchesBatchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.batches>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batches>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batches(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1BatchesBatchIdKey() {
  return ['v1', '/v1/batches/{batch_id}', 'DELETE'] as const
}

export function useDeleteV1BatchesBatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1BatchesBatchIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batches>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batches(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BatchesBatchIdAddKey() {
  return ['v1', '/v1/batches/{batch_id}/add', 'POST'] as const
}

export function usePostV1BatchesBatchIdAdd<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['add']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BatchesBatchIdAddKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['add']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batches>['add']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batches(params).add.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1BatchesBatchIdErrorsKey(
  params: Parameters<typeof client.v1.batches>[0],
  options?: Parameters<ReturnType<typeof client.v1.batches>['errors']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/batches/{batch_id}/errors', params, keyArgs] as const
}

export function useGetV1BatchesBatchIdErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batches>['errors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesBatchIdErrorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches(params).errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1BatchesBatchIdErrors<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.batches>['errors']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1BatchesBatchIdErrorsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['errors']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.batches(params).errors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1BatchesBatchIdProcessLabelsKey() {
  return ['v1', '/v1/batches/{batch_id}/process/labels', 'POST'] as const
}

export function usePostV1BatchesBatchIdProcessLabels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['process']['labels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['process']['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BatchesBatchIdProcessLabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['process']['labels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.batches>['process']['labels']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.batches>['process']['labels']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .batches(params)
          .process.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BatchesBatchIdRemoveKey() {
  return ['v1', '/v1/batches/{batch_id}/remove', 'POST'] as const
}

export function usePostV1BatchesBatchIdRemove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.batches>['remove']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.batches>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BatchesBatchIdRemoveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.batches>['remove']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.batches>['remove']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.batches(params).remove.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CarriersKey() {
  return ['v1', '/v1/carriers'] as const
}

export function useGetV1Carriers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.carriers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.carriers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CarriersKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Carriers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.carriers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.carriers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1CarriersKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.carriers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CarriersCarrierIdKey(params: Parameters<typeof client.v1.carriers>[0]) {
  return ['v1', '/v1/carriers/{carrier_id}', params] as const
}

export function useGetV1CarriersCarrierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CarriersCarrierId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1CarriersCarrierIdAddFundsKey() {
  return ['v1', '/v1/carriers/{carrier_id}/add_funds', 'PUT'] as const
}

export function usePutV1CarriersCarrierIdAddFunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['add_funds']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['add_funds']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1CarriersCarrierIdAddFundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['add_funds']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.carriers>['add_funds']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .carriers(params)
          .add_funds.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1CarriersCarrierIdOptionsKey(
  params: Parameters<typeof client.v1.carriers>[0],
) {
  return ['v1', '/v1/carriers/{carrier_id}/options', params] as const
}

export function useGetV1CarriersCarrierIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['options']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CarriersCarrierIdOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['options']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdOptionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['options']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).options.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CarriersCarrierIdPackagesKey(
  params: Parameters<typeof client.v1.carriers>[0],
) {
  return ['v1', '/v1/carriers/{carrier_id}/packages', params] as const
}

export function useGetV1CarriersCarrierIdPackages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['packages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdPackagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CarriersCarrierIdPackages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['packages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdPackagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['packages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1CarriersCarrierIdServicesKey(
  params: Parameters<typeof client.v1.carriers>[0],
) {
  return ['v1', '/v1/carriers/{carrier_id}/services', params] as const
}

export function useGetV1CarriersCarrierIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1CarriersCarrierIdServices<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.carriers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.carriers>['services']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1CarriersCarrierIdServicesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.carriers>['services']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.carriers(params).services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConnectionsCarriersCarrierNameKey() {
  return ['v1', '/v1/connections/carriers/{carrier_name}', 'POST'] as const
}

export function usePostV1ConnectionsCarriersCarrierName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections.carriers>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections.carriers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsCarriersCarrierNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections.carriers>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connections.carriers>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections
          .carriers(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConnectionsCarriersCarrierNameCarrierIdKey() {
  return ['v1', '/v1/connections/carriers/{carrier_name}/{carrier_id}', 'DELETE'] as const
}

export function useDeleteV1ConnectionsCarriersCarrierNameCarrierId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectionsCarriersCarrierNameCarrierIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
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
              ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.connections.carriers>>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections
          .carriers(params)(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectionsCarriersCarrierNameCarrierIdSettingsKey(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
) {
  return [
    'v1',
    '/v1/connections/carriers/{carrier_name}/{carrier_id}/settings',
    params,
    params2,
  ] as const
}

export function useGetV1ConnectionsCarriersCarrierNameCarrierIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectionsCarriersCarrierNameCarrierIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connections
          .carriers(params)(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectionsCarriersCarrierNameCarrierIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectionsCarriersCarrierNameCarrierIdSettingsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connections
          .carriers(params)(params2)
          .settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ConnectionsCarriersCarrierNameCarrierIdSettingsKey() {
  return ['v1', '/v1/connections/carriers/{carrier_name}/{carrier_id}/settings', 'PUT'] as const
}

export function usePutV1ConnectionsCarriersCarrierNameCarrierIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections.carriers>[0],
  params2: Parameters<ReturnType<typeof client.v1.connections.carriers>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ConnectionsCarriersCarrierNameCarrierIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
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
              ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.connections.carriers>>['settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections
          .carriers(params)(params2)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsInsuranceShipsuranceKey() {
  return ['v1', '/v1/connections/insurance/shipsurance', 'POST'] as const
}

export function usePostV1ConnectionsInsuranceShipsurance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[0]
      options?: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsInsuranceShipsuranceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[0]
        options?: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[0]
            options?: Parameters<typeof client.v1.connections.insurance.shipsurance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.insurance.shipsurance.post(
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

export function getDeleteV1ConnectionsInsuranceShipsuranceKey() {
  return ['v1', '/v1/connections/insurance/shipsurance', 'DELETE'] as const
}

export function useDeleteV1ConnectionsInsuranceShipsurance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.delete>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.delete>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[0]
      options?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectionsInsuranceShipsuranceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.insurance.shipsurance.delete>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[0]
        options?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[0]
            options?: Parameters<typeof client.v1.connections.insurance.shipsurance.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.insurance.shipsurance.delete(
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

export function getGetV1DownloadsDirSubdirFilenameKey(
  params: Parameters<typeof client.v1.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v1.downloads>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.downloads>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/downloads/{dir}/{subdir}/{filename}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1DownloadsDirSubdirFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v1.downloads>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.downloads>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DownloadsDirSubdirFilenameKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .downloads(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DownloadsDirSubdirFilename<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v1.downloads>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.downloads>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DownloadsDirSubdirFilenameKey(params, params2, params3, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.downloads>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .downloads(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EnvironmentWebhooksKey() {
  return ['v1', '/v1/environment/webhooks'] as const
}

export function useGetV1EnvironmentWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.environment.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentWebhooksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environment.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnvironmentWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.environment.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentWebhooksKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.environment.webhooks.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environment.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EnvironmentWebhooksKey() {
  return ['v1', '/v1/environment/webhooks', 'POST'] as const
}

export function usePostV1EnvironmentWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.environment.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.environment.webhooks.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.environment.webhooks.post>[0]
      options?: Parameters<typeof client.v1.environment.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EnvironmentWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.environment.webhooks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.environment.webhooks.post>[0]
        options?: Parameters<typeof client.v1.environment.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.environment.webhooks.post>[0]
            options?: Parameters<typeof client.v1.environment.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environment.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EnvironmentWebhooksWebhookIdKey(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
) {
  return ['v1', '/v1/environment/webhooks/{webhook_id}', params] as const
}

export function useGetV1EnvironmentWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environment.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnvironmentWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnvironmentWebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.environment.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1EnvironmentWebhooksWebhookIdKey() {
  return ['v1', '/v1/environment/webhooks/{webhook_id}', 'PUT'] as const
}

export function usePutV1EnvironmentWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EnvironmentWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environment
          .webhooks(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1EnvironmentWebhooksWebhookIdKey() {
  return ['v1', '/v1/environment/webhooks/{webhook_id}', 'DELETE'] as const
}

export function useDeleteV1EnvironmentWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.environment.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1EnvironmentWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.environment.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.environment.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.environment
          .webhooks(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1InsuranceShipsuranceAddFundsKey() {
  return ['v1', '/v1/insurance/shipsurance/add_funds', 'PATCH'] as const
}

export function usePatchV1InsuranceShipsuranceAddFunds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.add_funds.patch>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.insurance.shipsurance.add_funds.patch>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[0]
      options?: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1InsuranceShipsuranceAddFundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.insurance.shipsurance.add_funds.patch>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[0]
        options?: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[0]
            options?: Parameters<typeof client.v1.insurance.shipsurance.add_funds.patch>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.insurance.shipsurance.add_funds.patch(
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

export function getGetV1InsuranceShipsuranceBalanceKey() {
  return ['v1', '/v1/insurance/shipsurance/balance'] as const
}

export function useGetV1InsuranceShipsuranceBalance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.insurance.shipsurance.balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InsuranceShipsuranceBalanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.insurance.shipsurance.balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InsuranceShipsuranceBalance<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.insurance.shipsurance.balance.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InsuranceShipsuranceBalanceKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.insurance.shipsurance.balance.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.insurance.shipsurance.balance.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1LabelsKey(options?: Parameters<typeof client.v1.labels.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/labels', keyArgs] as const
}

export function useGetV1Labels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Labels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.labels.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.labels.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LabelsKey() {
  return ['v1', '/v1/labels', 'POST'] as const
}

export function usePostV1Labels<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.labels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.labels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.labels.post>[0]
      options?: Parameters<typeof client.v1.labels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LabelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.labels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.labels.post>[0]
        options?: Parameters<typeof client.v1.labels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.labels.post>[0]
            options?: Parameters<typeof client.v1.labels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.labels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LabelsExternalShipmentIdExternalShipmentIdKey(
  params: Parameters<typeof client.v1.labels.external_shipment_id>[0],
  options?: Parameters<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/labels/external_shipment_id/{external_shipment_id}', params, keyArgs] as const
}

export function useGetV1LabelsExternalShipmentIdExternalShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels.external_shipment_id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsExternalShipmentIdExternalShipmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels
          .external_shipment_id(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LabelsExternalShipmentIdExternalShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels.external_shipment_id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsExternalShipmentIdExternalShipmentIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels
          .external_shipment_id(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LabelsRatesRateIdKey() {
  return ['v1', '/v1/labels/rates/{rate_id}', 'POST'] as const
}

export function usePostV1LabelsRatesRateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.rates>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels.rates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.rates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LabelsRatesRateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.rates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.labels.rates>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.labels.rates(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1LabelsShipmentShipmentIdKey() {
  return ['v1', '/v1/labels/shipment/{shipment_id}', 'POST'] as const
}

export function usePostV1LabelsShipmentShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels.shipment>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels.shipment>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.shipment>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LabelsShipmentShipmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels.shipment>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.labels.shipment>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.labels.shipment(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LabelsLabelIdKey(
  params: Parameters<typeof client.v1.labels>[0],
  options?: Parameters<ReturnType<typeof client.v1.labels>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/labels/{label_id}', params, keyArgs] as const
}

export function useGetV1LabelsLabelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsLabelIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LabelsLabelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.labels>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsLabelIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1LabelsLabelIdReturnKey() {
  return ['v1', '/v1/labels/{label_id}/return', 'POST'] as const
}

export function usePostV1LabelsLabelIdReturn<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['return']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1LabelsLabelIdReturnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['return']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.labels>['return']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.labels(params).return.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1LabelsLabelIdTrackKey(params: Parameters<typeof client.v1.labels>[0]) {
  return ['v1', '/v1/labels/{label_id}/track', params] as const
}

export function useGetV1LabelsLabelIdTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.labels>['track']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsLabelIdTrackKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels(params).track.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1LabelsLabelIdTrack<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.labels>['track']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1LabelsLabelIdTrackKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['track']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.labels(params).track.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1LabelsLabelIdVoidKey() {
  return ['v1', '/v1/labels/{label_id}/void', 'PUT'] as const
}

export function usePutV1LabelsLabelIdVoid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.labels>['void']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.labels>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['void']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1LabelsLabelIdVoidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.labels>['void']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.labels>['void']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.labels(params).void.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ManifestsKey(options?: Parameters<typeof client.v1.manifests.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/manifests', keyArgs] as const
}

export function useGetV1Manifests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.manifests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManifestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.manifests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Manifests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.manifests.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManifestsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.manifests.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.manifests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ManifestsKey() {
  return ['v1', '/v1/manifests', 'POST'] as const
}

export function usePostV1Manifests<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.manifests.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.manifests.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.manifests.post>[0]
      options?: Parameters<typeof client.v1.manifests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ManifestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.manifests.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.manifests.post>[0]
        options?: Parameters<typeof client.v1.manifests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.manifests.post>[0]
            options?: Parameters<typeof client.v1.manifests.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.manifests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ManifestsRequestsManifestRequestIdKey(
  params: Parameters<typeof client.v1.manifests.requests>[0],
) {
  return ['v1', '/v1/manifests/requests/{manifest_request_id}', params] as const
}

export function useGetV1ManifestsRequestsManifestRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests.requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.manifests.requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManifestsRequestsManifestRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.manifests.requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ManifestsRequestsManifestRequestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests.requests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.manifests.requests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManifestsRequestsManifestRequestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests.requests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.manifests.requests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ManifestsManifestIdKey(params: Parameters<typeof client.v1.manifests>[0]) {
  return ['v1', '/v1/manifests/{manifest_id}', params] as const
}

export function useGetV1ManifestsManifestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.manifests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManifestsManifestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.manifests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ManifestsManifestId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.manifests>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.manifests>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ManifestsManifestIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.manifests>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.manifests(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1PackagesKey() {
  return ['v1', '/v1/packages'] as const
}

export function useGetV1Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1PackagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.packages.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1PackagesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.packages.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.packages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PackagesKey() {
  return ['v1', '/v1/packages', 'POST'] as const
}

export function usePostV1Packages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.packages.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.packages.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.packages.post>[0]
      options?: Parameters<typeof client.v1.packages.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PackagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.packages.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.packages.post>[0]
        options?: Parameters<typeof client.v1.packages.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.packages.post>[0]
            options?: Parameters<typeof client.v1.packages.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.packages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PackagesPackageIdKey(params: Parameters<typeof client.v1.packages>[0]) {
  return ['v1', '/v1/packages/{package_id}', params] as const
}

export function useGetV1PackagesPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackagesPackageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PackagesPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.packages>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PackagesPackageIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.packages(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1PackagesPackageIdKey() {
  return ['v1', '/v1/packages/{package_id}', 'PUT'] as const
}

export function usePutV1PackagesPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.packages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.packages>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1PackagesPackageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.packages>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.packages>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.packages>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.packages>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.packages(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1PackagesPackageIdKey() {
  return ['v1', '/v1/packages/{package_id}', 'DELETE'] as const
}

export function useDeleteV1PackagesPackageId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.packages>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.packages>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PackagesPackageIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.packages>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.packages>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.packages(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PickupsKey(options?: Parameters<typeof client.v1.pickups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/pickups', keyArgs] as const
}

export function useGetV1Pickups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.pickups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PickupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.pickups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Pickups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.pickups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PickupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.pickups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.pickups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PickupsKey() {
  return ['v1', '/v1/pickups', 'POST'] as const
}

export function usePostV1Pickups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pickups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.pickups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.pickups.post>[0]
      options?: Parameters<typeof client.v1.pickups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PickupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.pickups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.pickups.post>[0]
        options?: Parameters<typeof client.v1.pickups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.pickups.post>[0]
            options?: Parameters<typeof client.v1.pickups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.pickups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PickupsPickupIdKey(params: Parameters<typeof client.v1.pickups>[0]) {
  return ['v1', '/v1/pickups/{pickup_id}', params] as const
}

export function useGetV1PickupsPickupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.pickups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.pickups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PickupsPickupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.pickups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PickupsPickupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.pickups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.pickups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PickupsPickupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.pickups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1PickupsPickupIdKey() {
  return ['v1', '/v1/pickups/{pickup_id}', 'DELETE'] as const
}

export function useDeleteV1PickupsPickupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.pickups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PickupsPickupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.pickups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.pickups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.pickups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RatesKey() {
  return ['v1', '/v1/rates', 'POST'] as const
}

export function usePostV1Rates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.rates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.rates.post>[0]
      options?: Parameters<typeof client.v1.rates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.rates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.rates.post>[0]
        options?: Parameters<typeof client.v1.rates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.rates.post>[0]
            options?: Parameters<typeof client.v1.rates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.rates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RatesBulkKey() {
  return ['v1', '/v1/rates/bulk', 'POST'] as const
}

export function usePostV1RatesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.rates.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.rates.bulk.post>[0]
      options?: Parameters<typeof client.v1.rates.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RatesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.rates.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.rates.bulk.post>[0]
        options?: Parameters<typeof client.v1.rates.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.rates.bulk.post>[0]
            options?: Parameters<typeof client.v1.rates.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.rates.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RatesEstimateKey() {
  return ['v1', '/v1/rates/estimate', 'POST'] as const
}

export function usePostV1RatesEstimate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rates.estimate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.rates.estimate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.rates.estimate.post>[0]
      options?: Parameters<typeof client.v1.rates.estimate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RatesEstimateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.rates.estimate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.rates.estimate.post>[0]
        options?: Parameters<typeof client.v1.rates.estimate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.rates.estimate.post>[0]
            options?: Parameters<typeof client.v1.rates.estimate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.rates.estimate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RatesRateIdKey(params: Parameters<typeof client.v1.rates>[0]) {
  return ['v1', '/v1/rates/{rate_id}', params] as const
}

export function useGetV1RatesRateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.rates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.rates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RatesRateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.rates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RatesRateId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.rates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.rates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RatesRateIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.rates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.rates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ServicePointsListKey() {
  return ['v1', '/v1/service_points/list', 'POST'] as const
}

export function usePostV1ServicePointsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.service_points.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.service_points.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.service_points.list.post>[0]
      options?: Parameters<typeof client.v1.service_points.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ServicePointsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.service_points.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.service_points.list.post>[0]
        options?: Parameters<typeof client.v1.service_points.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.service_points.list.post>[0]
            options?: Parameters<typeof client.v1.service_points.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.service_points.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ServicePointsCarrierCodeCountryCodeServicePointIdKey(
  params: Parameters<typeof client.v1.service_points>[0],
  params2: Parameters<ReturnType<typeof client.v1.service_points>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.service_points>>>[0],
) {
  return [
    'v1',
    '/v1/service_points/{carrier_code}/{country_code}/{service_point_id}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1ServicePointsCarrierCodeCountryCodeServicePointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.service_points>[0],
  params2: Parameters<ReturnType<typeof client.v1.service_points>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.service_points>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServicePointsCarrierCodeCountryCodeServicePointIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .service_points(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ServicePointsCarrierCodeCountryCodeServicePointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.service_points>[0],
  params2: Parameters<ReturnType<typeof client.v1.service_points>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.service_points>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ServicePointsCarrierCodeCountryCodeServicePointIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.v1.service_points>>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .service_points(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ShipmentsKey(options?: Parameters<typeof client.v1.shipments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipments', keyArgs] as const
}

export function useGetV1Shipments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.shipments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Shipments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.shipments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.shipments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ShipmentsKey() {
  return ['v1', '/v1/shipments', 'POST'] as const
}

export function usePostV1Shipments<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.shipments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.shipments.post>[0]
      options?: Parameters<typeof client.v1.shipments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ShipmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.shipments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.shipments.post>[0]
        options?: Parameters<typeof client.v1.shipments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.shipments.post>[0]
            options?: Parameters<typeof client.v1.shipments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shipments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ShipmentsExternalShipmentIdExternalShipmentIdKey(
  params: Parameters<typeof client.v1.shipments.external_shipment_id>[0],
) {
  return ['v1', '/v1/shipments/external_shipment_id/{external_shipment_id}', params] as const
}

export function useGetV1ShipmentsExternalShipmentIdExternalShipmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments.external_shipment_id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsExternalShipmentIdExternalShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments
          .external_shipment_id(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ShipmentsExternalShipmentIdExternalShipmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments.external_shipment_id>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsExternalShipmentIdExternalShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments.external_shipment_id>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments
          .external_shipment_id(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ShipmentsRecognizeKey() {
  return ['v1', '/v1/shipments/recognize', 'PUT'] as const
}

export function usePutV1ShipmentsRecognize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shipments.recognize.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.shipments.recognize.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.shipments.recognize.put>[0]
      options?: Parameters<typeof client.v1.shipments.recognize.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ShipmentsRecognizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.shipments.recognize.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.shipments.recognize.put>[0]
        options?: Parameters<typeof client.v1.shipments.recognize.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.shipments.recognize.put>[0]
            options?: Parameters<typeof client.v1.shipments.recognize.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shipments.recognize.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ShipmentsShipmentIdKey(params: Parameters<typeof client.v1.shipments>[0]) {
  return ['v1', '/v1/shipments/{shipment_id}', params] as const
}

export function useGetV1ShipmentsShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ShipmentsShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsShipmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ShipmentsShipmentIdKey() {
  return ['v1', '/v1/shipments/{shipment_id}', 'PUT'] as const
}

export function usePutV1ShipmentsShipmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shipments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shipments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ShipmentsShipmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.shipments>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shipments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.shipments>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.shipments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shipments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1ShipmentsShipmentIdCancelKey() {
  return ['v1', '/v1/shipments/{shipment_id}/cancel', 'PUT'] as const
}

export function usePutV1ShipmentsShipmentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['cancel']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ShipmentsShipmentIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['cancel']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.shipments>['cancel']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.shipments(params).cancel.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ShipmentsShipmentIdRatesKey(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: Parameters<ReturnType<typeof client.v1.shipments>['rates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shipments/{shipment_id}/rates', params, keyArgs] as const
}

export function useGetV1ShipmentsShipmentIdRates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipments>['rates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsShipmentIdRatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments(params).rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ShipmentsShipmentIdRates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.shipments>['rates']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ShipmentsShipmentIdRatesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.shipments>['rates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.shipments(params).rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ShipmentsShipmentIdTagsTagNameKey() {
  return ['v1', '/v1/shipments/{shipment_id}/tags/{tag_name}', 'POST'] as const
}

export function usePostV1ShipmentsShipmentIdTagsTagName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  params2: Parameters<ReturnType<typeof client.v1.shipments>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ShipmentsShipmentIdTagsTagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .shipments(params)
          .tags(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ShipmentsShipmentIdTagsTagNameKey() {
  return ['v1', '/v1/shipments/{shipment_id}/tags/{tag_name}', 'DELETE'] as const
}

export function useDeleteV1ShipmentsShipmentIdTagsTagName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.shipments>[0],
  params2: Parameters<ReturnType<typeof client.v1.shipments>['tags']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ShipmentsShipmentIdTagsTagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.shipments>['tags']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .shipments(params)
          .tags(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TagsKey() {
  return ['v1', '/v1/tags'] as const
}

export function useGetV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TagsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TagsTagNameKey() {
  return ['v1', '/v1/tags/{tag_name}', 'POST'] as const
}

export function usePostV1TagsTagName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsTagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TagsTagNameKey() {
  return ['v1', '/v1/tags/{tag_name}', 'DELETE'] as const
}

export function useDeleteV1TagsTagName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TagsTagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1TagsTagNameNewTagNameKey() {
  return ['v1', '/v1/tags/{tag_name}/{new_tag_name}', 'PUT'] as const
}

export function usePutV1TagsTagNameNewTagName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tags>>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tags>[0],
  params2: Parameters<ReturnType<typeof client.v1.tags>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tags>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TagsTagNameNewTagNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tags>>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client.v1.tags>>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params)(params2).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokensEphemeralKey() {
  return ['v1', '/v1/tokens/ephemeral', 'POST'] as const
}

export function usePostV1TokensEphemeral<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokens.ephemeral.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokens.ephemeral.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.tokens.ephemeral.post>[0]
      options?: Parameters<typeof client.v1.tokens.ephemeral.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokensEphemeralKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tokens.ephemeral.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.tokens.ephemeral.post>[0]
        options?: Parameters<typeof client.v1.tokens.ephemeral.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.tokens.ephemeral.post>[0]
            options?: Parameters<typeof client.v1.tokens.ephemeral.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokens.ephemeral.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TrackingKey(options?: Parameters<typeof client.v1.tracking.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tracking', keyArgs] as const
}

export function useGetV1Tracking<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tracking.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TrackingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tracking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tracking<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.tracking.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TrackingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tracking.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tracking.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TrackingStartKey() {
  return ['v1', '/v1/tracking/start', 'POST'] as const
}

export function usePostV1TrackingStart<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.start.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tracking.start.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.tracking.start.post>[0]
      options?: Parameters<typeof client.v1.tracking.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TrackingStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tracking.start.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.tracking.start.post>[0]
        options?: Parameters<typeof client.v1.tracking.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.tracking.start.post>[0]
            options?: Parameters<typeof client.v1.tracking.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tracking.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TrackingStopKey() {
  return ['v1', '/v1/tracking/stop', 'POST'] as const
}

export function usePostV1TrackingStop<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tracking.stop.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tracking.stop.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.tracking.stop.post>[0]
      options?: Parameters<typeof client.v1.tracking.stop.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TrackingStopKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tracking.stop.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.tracking.stop.post>[0]
        options?: Parameters<typeof client.v1.tracking.stop.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.tracking.stop.post>[0]
            options?: Parameters<typeof client.v1.tracking.stop.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tracking.stop.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WarehousesKey() {
  return ['v1', '/v1/warehouses'] as const
}

export function useGetV1Warehouses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.warehouses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WarehousesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Warehouses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.warehouses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WarehousesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.warehouses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1WarehousesKey() {
  return ['v1', '/v1/warehouses', 'POST'] as const
}

export function usePostV1Warehouses<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.warehouses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.warehouses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.warehouses.post>[0]
      options?: Parameters<typeof client.v1.warehouses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WarehousesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.warehouses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.warehouses.post>[0]
        options?: Parameters<typeof client.v1.warehouses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.warehouses.post>[0]
            options?: Parameters<typeof client.v1.warehouses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.warehouses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WarehousesWarehouseIdKey(
  params: Parameters<typeof client.v1.warehouses>[0],
) {
  return ['v1', '/v1/warehouses/{warehouse_id}', params] as const
}

export function useGetV1WarehousesWarehouseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehousesWarehouseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WarehousesWarehouseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.warehouses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WarehousesWarehouseIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.warehouses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1WarehousesWarehouseIdKey() {
  return ['v1', '/v1/warehouses/{warehouse_id}', 'PUT'] as const
}

export function usePutV1WarehousesWarehouseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WarehousesWarehouseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.warehouses(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1WarehousesWarehouseIdKey() {
  return ['v1', '/v1/warehouses/{warehouse_id}', 'DELETE'] as const
}

export function useDeleteV1WarehousesWarehouseId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1WarehousesWarehouseIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.warehouses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1WarehousesWarehouseIdSettingsKey() {
  return ['v1', '/v1/warehouses/{warehouse_id}/settings', 'PUT'] as const
}

export function usePutV1WarehousesWarehouseIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.warehouses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1WarehousesWarehouseIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.warehouses>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.warehouses>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .warehouses(params)
          .settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
