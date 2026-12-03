import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1FoldersKey(options: Parameters<typeof client.v1.folders.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/folders', keyArgs] as const
}

export function useGetV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.folders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FoldersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.folders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FoldersKey() {
  return ['v1', '/v1/folders', 'POST'] as const
}

export function usePostV1Folders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.folders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.folders.post>[0]
      options?: Parameters<typeof client.v1.folders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FoldersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.folders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.folders.post>[0]
        options?: Parameters<typeof client.v1.folders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.folders.post>[0]
            options?: Parameters<typeof client.v1.folders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.folders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FoldersIdKey(params: Parameters<typeof client.v1.folders>[0]) {
  return ['v1', '/v1/folders/{id}', params] as const
}

export function useGetV1FoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1FoldersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FoldersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.folders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1FoldersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.folders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FoldersIdKey() {
  return ['v1', '/v1/folders/{id}', 'POST'] as const
}

export function usePostV1FoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.folders>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.folders>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.folders>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.folders(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FoldersIdKey() {
  return ['v1', '/v1/folders/{id}', 'DELETE'] as const
}

export function useDeleteV1FoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.folders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FoldersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.folders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.folders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.folders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FlowsKey(options: Parameters<typeof client.v1.flows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows', keyArgs] as const
}

export function useGetV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.flows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.flows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FlowsKey() {
  return ['v1', '/v1/flows', 'POST'] as const
}

export function usePostV1Flows<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.flows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.flows.post>[0]
      options?: Parameters<typeof client.v1.flows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.flows.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.flows.post>[0]
        options?: Parameters<typeof client.v1.flows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.flows.post>[0]
            options?: Parameters<typeof client.v1.flows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FlowsIdKey(
  params: Parameters<typeof client.v1.flows>[0],
  options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows/{id}', params, keyArgs] as const
}

export function useGetV1FlowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FlowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.flows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FlowsIdKey() {
  return ['v1', '/v1/flows/{id}', 'POST'] as const
}

export function usePostV1FlowsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.flows>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.flows>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.flows>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1FlowsIdKey() {
  return ['v1', '/v1/flows/{id}', 'DELETE'] as const
}

export function useDeleteV1FlowsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FlowsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.flows>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.flows(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FlowsIdTemplateKey(
  params: Parameters<typeof client.v1.flows>[0],
  options?: Parameters<ReturnType<typeof client.v1.flows>['template']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flows/{id}/template', params, keyArgs] as const
}

export function useGetV1FlowsIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.flows>['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsIdTemplateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows(params).template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FlowsIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.flows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.flows>['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowsIdTemplateKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.flows>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.flows(params).template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1SampleDataTestStepKey() {
  return ['v1', '/v1/sample-data/test-step', 'POST'] as const
}

export function usePostV1SampleDataTestStep<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sample-data']['test-step']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sample-data']['test-step']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[0]
      options?: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SampleDataTestStepKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['sample-data']['test-step']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[0]
        options?: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[0]
            options?: Parameters<(typeof client.v1)['sample-data']['test-step']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['sample-data']['test-step'].post(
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

export function getGetV1SampleDataKey(
  options: Parameters<(typeof client.v1)['sample-data']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sample-data', keyArgs] as const
}

export function useGetV1SampleData<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['sample-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SampleDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['sample-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SampleData<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['sample-data']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SampleDataKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['sample-data']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['sample-data'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FlowRunsKey(
  options: Parameters<(typeof client.v1)['flow-runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flow-runs', keyArgs] as const
}

export function useGetV1FlowRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['flow-runs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['flow-runs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FlowRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['flow-runs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client.v1)['flow-runs']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['flow-runs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FlowRunsCountByStatusKey(
  options: Parameters<(typeof client.v1)['flow-runs']['count-by-status']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/flow-runs/count-by-status', keyArgs] as const
}

export function useGetV1FlowRunsCountByStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['flow-runs']['count-by-status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowRunsCountByStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['flow-runs']['count-by-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FlowRunsCountByStatus<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['flow-runs']['count-by-status']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FlowRunsCountByStatusKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['flow-runs']['count-by-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['flow-runs']['count-by-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FlowRunsIdKey(params: Parameters<(typeof client.v1)['flow-runs']>[0]) {
  return ['v1', '/v1/flow-runs/{id}', params] as const
}

export function useGetV1FlowRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['flow-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['flow-runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1FlowRunsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['flow-runs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FlowRunsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['flow-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['flow-runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1FlowRunsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['flow-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['flow-runs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FlowRunsCancelKey() {
  return ['v1', '/v1/flow-runs/cancel', 'POST'] as const
}

export function usePostV1FlowRunsCancel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['flow-runs']['cancel']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['flow-runs']['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[0]
      options?: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FlowRunsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['flow-runs']['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[0]
        options?: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[0]
            options?: Parameters<(typeof client.v1)['flow-runs']['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['flow-runs'].cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppConnectionsKey(
  options: Parameters<(typeof client.v1)['app-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/app-connections', keyArgs] as const
}

export function useGetV1AppConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['app-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['app-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['app-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['app-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['app-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppConnectionsKey() {
  return ['v1', '/v1/app-connections', 'POST'] as const
}

export function usePostV1AppConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['app-connections']['post']>[0]
      options?: Parameters<(typeof client.v1)['app-connections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['app-connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['app-connections']['post']>[0]
        options?: Parameters<(typeof client.v1)['app-connections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['app-connections']['post']>[0]
            options?: Parameters<(typeof client.v1)['app-connections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['app-connections'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppConnectionsIdKey(
  params: Parameters<(typeof client.v1)['app-connections']>[0],
) {
  return ['v1', '/v1/app-connections/{id}', params] as const
}

export function useGetV1AppConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['app-connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['app-connections'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['app-connections']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppConnectionsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['app-connections'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppConnectionsIdKey() {
  return ['v1', '/v1/app-connections/{id}', 'POST'] as const
}

export function usePostV1AppConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['app-connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['app-connections'](params).post(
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

export function getDeleteV1AppConnectionsIdKey() {
  return ['v1', '/v1/app-connections/{id}', 'DELETE'] as const
}

export function useDeleteV1AppConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['app-connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['app-connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['app-connections']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['app-connections'](params).delete(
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

export function getGetV1AppConnectionsOwnersKey(
  options: Parameters<(typeof client.v1)['app-connections']['owners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/app-connections/owners', keyArgs] as const
}

export function useGetV1AppConnectionsOwners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['app-connections']['owners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppConnectionsOwnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['app-connections'].owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppConnectionsOwners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['app-connections']['owners']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppConnectionsOwnersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['app-connections']['owners']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['app-connections'].owners.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppConnectionsReplaceKey() {
  return ['v1', '/v1/app-connections/replace', 'POST'] as const
}

export function usePostV1AppConnectionsReplace<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['app-connections']['replace']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['app-connections']['replace']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[0]
      options?: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppConnectionsReplaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['app-connections']['replace']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[0]
        options?: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[0]
            options?: Parameters<(typeof client.v1)['app-connections']['replace']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['app-connections'].replace.post(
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

export function getPostV1AppConnectionsOauth2AuthorizationUrlKey() {
  return ['v1', '/v1/app-connections/oauth2/authorization-url', 'POST'] as const
}

export function usePostV1AppConnectionsOauth2AuthorizationUrl<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
      >[0]
      options?: Parameters<
        (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppConnectionsOauth2AuthorizationUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
        >[0]
        options?: Parameters<
          (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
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
              (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1)['app-connections']['oauth2']['authorization-url']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['app-connections'].oauth2['authorization-url'].post(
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

export function getGetV1VariablesKey(options: Parameters<typeof client.v1.variables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/variables', keyArgs] as const
}

export function useGetV1Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.variables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1VariablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.variables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.variables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1VariablesKey() {
  return ['v1', '/v1/variables', 'POST'] as const
}

export function usePostV1Variables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.variables.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.variables.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.variables.post>[0]
      options?: Parameters<typeof client.v1.variables.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1VariablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.variables.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.variables.post>[0]
        options?: Parameters<typeof client.v1.variables.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.variables.post>[0]
            options?: Parameters<typeof client.v1.variables.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.variables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1VariablesIdKey() {
  return ['v1', '/v1/variables/{id}', 'POST'] as const
}

export function usePostV1VariablesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.variables>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1VariablesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.variables>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.variables>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.variables(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1VariablesIdKey() {
  return ['v1', '/v1/variables/{id}', 'DELETE'] as const
}

export function useDeleteV1VariablesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.variables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1VariablesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.variables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.variables>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.variables(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1PlatformsIdKey(params: Parameters<typeof client.v1.platforms>[0]) {
  return ['v1', '/v1/platforms/{id}', params] as const
}

export function useGetV1PlatformsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.platforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.platforms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PlatformsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.platforms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PlatformsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.platforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.platforms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PlatformsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.platforms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProjectsProjectIdMcpServerKey(
  params: Parameters<typeof client.v1.projects>[0],
) {
  return ['v1', '/v1/projects/{projectId}/mcp-server', params] as const
}

export function useGetV1ProjectsProjectIdMcpServer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdMcpServerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params)['mcp-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectsProjectIdMcpServer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsProjectIdMcpServerKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects(params)['mcp-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsProjectIdMcpServerKey() {
  return ['v1', '/v1/projects/{projectId}/mcp-server', 'POST'] as const
}

export function usePostV1ProjectsProjectIdMcpServer<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectIdMcpServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          ['mcp-server'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectIdMcpServerRotateKey() {
  return ['v1', '/v1/projects/{projectId}/mcp-server/rotate', 'POST'] as const
}

export function usePostV1ProjectsProjectIdMcpServerRotate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectIdMcpServerRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']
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
              ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['mcp-server']['rotate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          ['mcp-server'].rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1McpServerKey() {
  return ['v1', '/v1/mcp-server'] as const
}

export function useGetV1McpServer<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['mcp-server']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1McpServerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['mcp-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1McpServer<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['mcp-server']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1McpServerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['mcp-server']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['mcp-server'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1McpServerKey() {
  return ['v1', '/v1/mcp-server', 'POST'] as const
}

export function usePostV1McpServer<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['mcp-server']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['mcp-server']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['mcp-server']['post']>[0]
      options?: Parameters<(typeof client.v1)['mcp-server']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1McpServerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['mcp-server']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['mcp-server']['post']>[0]
        options?: Parameters<(typeof client.v1)['mcp-server']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['mcp-server']['post']>[0]
            options?: Parameters<(typeof client.v1)['mcp-server']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['mcp-server'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1McpServerRotateKey() {
  return ['v1', '/v1/mcp-server/rotate', 'POST'] as const
}

export function usePostV1McpServerRotate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['mcp-server']['rotate']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['mcp-server']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[0]
      options?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1McpServerRotateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['mcp-server']['rotate']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[0]
        options?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[0]
            options?: Parameters<(typeof client.v1)['mcp-server']['rotate']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['mcp-server'].rotate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1McpOauthApproveKey() {
  return ['v1', '/v1/mcp-oauth/approve', 'POST'] as const
}

export function usePostV1McpOauthApprove<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['mcp-oauth']['approve']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['mcp-oauth']['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[0]
      options?: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1McpOauthApproveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['mcp-oauth']['approve']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[0]
        options?: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[0]
            options?: Parameters<(typeof client.v1)['mcp-oauth']['approve']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['mcp-oauth'].approve.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsProjectIdAgentToolsMcpValidateKey() {
  return ['v1', '/v1/projects/{projectId}/agent-tools/mcp/validate', 'POST'] as const
}

export function usePostV1ProjectsProjectIdAgentToolsMcpValidate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsProjectIdAgentToolsMcpValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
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
              ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.projects>['agent-tools']['mcp']['validate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .projects(params)
          ['agent-tools'].mcp.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UsersKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function useGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1UsersIdKey(params: Parameters<typeof client.v1.users>[0]) {
  return ['v1', '/v1/users/{id}', params] as const
}

export function useGetV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1UsersIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UsersIdKey() {
  return ['v1', '/v1/users/{id}', 'POST'] as const
}

export function usePostV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.users>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.users>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UsersIdKey() {
  return ['v1', '/v1/users/{id}', 'DELETE'] as const
}

export function useDeleteV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserInvitationsKey(
  options: Parameters<(typeof client.v1)['user-invitations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/user-invitations', keyArgs] as const
}

export function useGetV1UserInvitations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['user-invitations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['user-invitations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserInvitations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['user-invitations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['user-invitations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['user-invitations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UserInvitationsKey() {
  return ['v1', '/v1/user-invitations', 'POST'] as const
}

export function usePostV1UserInvitations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['user-invitations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['user-invitations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['user-invitations']['post']>[0]
      options?: Parameters<(typeof client.v1)['user-invitations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserInvitationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['user-invitations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['user-invitations']['post']>[0]
        options?: Parameters<(typeof client.v1)['user-invitations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['user-invitations']['post']>[0]
            options?: Parameters<(typeof client.v1)['user-invitations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['user-invitations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1UserInvitationsIdKey() {
  return ['v1', '/v1/user-invitations/{id}', 'DELETE'] as const
}

export function useDeleteV1UserInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['user-invitations']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['user-invitations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['user-invitations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1UserInvitationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['user-invitations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['user-invitations']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['user-invitations'](params).delete(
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

export function getGetV1WorkerMachinesQueueMetricsKey() {
  return ['v1', '/v1/worker-machines/queue-metrics'] as const
}

export function useGetV1WorkerMachinesQueueMetrics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['worker-machines']['queue-metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkerMachinesQueueMetricsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['worker-machines']['queue-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkerMachinesQueueMetrics<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['worker-machines']['queue-metrics']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkerMachinesQueueMetricsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['worker-machines']['queue-metrics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['worker-machines']['queue-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TablesIdKey(params: Parameters<typeof client.v1.tables>[0]) {
  return ['v1', '/v1/tables/{id}', params] as const
}

export function useGetV1TablesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TablesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TablesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1TablesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TablesIdKey() {
  return ['v1', '/v1/tables/{id}', 'POST'] as const
}

export function usePostV1TablesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tables>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tables>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TablesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tables>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tables>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tables(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TablesIdKey() {
  return ['v1', '/v1/tables/{id}', 'DELETE'] as const
}

export function useDeleteV1TablesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TablesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tables(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TablesKey(options: Parameters<typeof client.v1.tables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tables', keyArgs] as const
}

export function useGetV1Tables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tables.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.tables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Tables<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tables.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.tables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TablesIdTemplateKey(params: Parameters<typeof client.v1.tables>[0]) {
  return ['v1', '/v1/tables/{id}/template', params] as const
}

export function useGetV1TablesIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tables>['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesIdTemplateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables(params).template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TablesIdTemplate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tables>['template']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesIdTemplateKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['template']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables(params).template.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TablesCountKey(options: Parameters<typeof client.v1.tables.count.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/tables/count', keyArgs] as const
}

export function useGetV1TablesCount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tables.count.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tables.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.tables.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.tables.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TablesCount<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tables.count.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tables.count.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.tables.count.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesCountKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.tables.count.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TablesIdExportKey(params: Parameters<typeof client.v1.tables>[0]) {
  return ['v1', '/v1/tables/{id}/export', params] as const
}

export function useGetV1TablesIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tables>['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesIdExportKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables(params).export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TablesIdExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tables>['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TablesIdExportKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tables(params).export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TablesIdWebhooksKey() {
  return ['v1', '/v1/tables/{id}/webhooks', 'POST'] as const
}

export function usePostV1TablesIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TablesIdWebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['webhooks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tables(params).webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TablesIdWebhooksWebhookIdKey() {
  return ['v1', '/v1/tables/{id}/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteV1TablesIdWebhooksWebhookId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  params2: Parameters<ReturnType<typeof client.v1.tables>['webhooks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TablesIdWebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.tables>['webhooks']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .tables(params)
          .webhooks(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TablesIdClearKey() {
  return ['v1', '/v1/tables/{id}/clear', 'POST'] as const
}

export function usePostV1TablesIdClear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.tables>['clear']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.tables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TablesIdClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tables>['clear']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tables>['clear']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tables(params).clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RecordsIdKey() {
  return ['v1', '/v1/records/{id}', 'POST'] as const
}

export function usePostV1RecordsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.records>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.records>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.records>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.records>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.records>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RecordsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.records>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.records>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.records>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.records>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.records>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.records(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RecordsKey(options: Parameters<typeof client.v1.records.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/records', keyArgs] as const
}

export function useGetV1Records<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.records.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Records<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.records.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.records.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.v1.records.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RecordsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.records.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1RecordsKey() {
  return ['v1', '/v1/records', 'DELETE'] as const
}

export function useDeleteV1Records<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.records.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.records.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.records.delete>[0]
      options?: Parameters<typeof client.v1.records.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.records.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.records.delete>[0]
        options?: Parameters<typeof client.v1.records.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.records.delete>[0]
            options?: Parameters<typeof client.v1.records.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.records.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1KnowledgeBaseFilesKey(
  options: Parameters<(typeof client.v1)['knowledge-base']['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/knowledge-base/files', keyArgs] as const
}

export function useGetV1KnowledgeBaseFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['knowledge-base']['files']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KnowledgeBaseFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['knowledge-base'].files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KnowledgeBaseFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['knowledge-base']['files']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KnowledgeBaseFilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['knowledge-base'].files.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1KnowledgeBaseFilesKey() {
  return ['v1', '/v1/knowledge-base/files', 'POST'] as const
}

export function usePostV1KnowledgeBaseFiles<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[0]
      options?: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1KnowledgeBaseFilesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[0]
        options?: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[0]
            options?: Parameters<(typeof client.v1)['knowledge-base']['files']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['knowledge-base'].files.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1KnowledgeBaseFilesUploadKey() {
  return ['v1', '/v1/knowledge-base/files/upload', 'POST'] as const
}

export function usePostV1KnowledgeBaseFilesUpload<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['upload']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['upload']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[0]
      options: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1KnowledgeBaseFilesUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[0]
        options: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[0]
            options: Parameters<(typeof client.v1)['knowledge-base']['files']['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['knowledge-base'].files.upload.post(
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

export function getDeleteV1KnowledgeBaseFilesIdKey() {
  return ['v1', '/v1/knowledge-base/files/{id}', 'DELETE'] as const
}

export function useDeleteV1KnowledgeBaseFilesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1KnowledgeBaseFilesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>[0]
        options: Parameters<ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']>[1]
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
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['knowledge-base']
          .files(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1KnowledgeBaseFilesIdChunksCountKey(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
) {
  return ['v1', '/v1/knowledge-base/files/{id}/chunks/count', params] as const
}

export function useGetV1KnowledgeBaseFilesIdChunksCount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KnowledgeBaseFilesIdChunksCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['knowledge-base']
          .files(params)
          .chunks.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KnowledgeBaseFilesIdChunksCount<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KnowledgeBaseFilesIdChunksCountKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['count']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['knowledge-base']
          .files(params)
          .chunks.count.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1KnowledgeBaseFilesIdExtractChunksKey() {
  return ['v1', '/v1/knowledge-base/files/{id}/extract-chunks', 'POST'] as const
}

export function usePostV1KnowledgeBaseFilesIdExtractChunks<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1KnowledgeBaseFilesIdExtractChunksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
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
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['extract-chunks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['knowledge-base']
          .files(params)
          ['extract-chunks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1KnowledgeBaseFilesIdStoreChunksKey() {
  return ['v1', '/v1/knowledge-base/files/{id}/store-chunks', 'POST'] as const
}

export function usePostV1KnowledgeBaseFilesIdStoreChunks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1KnowledgeBaseFilesIdStoreChunksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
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
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['knowledge-base']['files']>['store-chunks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['knowledge-base']
          .files(params)
          ['store-chunks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1KnowledgeBaseFilesIdChunksKey(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/knowledge-base/files/{id}/chunks', params, keyArgs] as const
}

export function useGetV1KnowledgeBaseFilesIdChunks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KnowledgeBaseFilesIdChunksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['knowledge-base']
          .files(params)
          .chunks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1KnowledgeBaseFilesIdChunks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['knowledge-base']['files']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1KnowledgeBaseFilesIdChunksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['knowledge-base']['files']>['chunks']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['knowledge-base']
          .files(params)
          .chunks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1KnowledgeBaseFilesSearchKey() {
  return ['v1', '/v1/knowledge-base/files/search', 'POST'] as const
}

export function usePostV1KnowledgeBaseFilesSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['search']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[0]
      options?: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1KnowledgeBaseFilesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['knowledge-base']['files']['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[0]
        options?: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[0]
            options?: Parameters<(typeof client.v1)['knowledge-base']['files']['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['knowledge-base'].files.search.post(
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

export function getGetV1TemplatesIdKey(params: Parameters<typeof client.v1.templates>[0]) {
  return ['v1', '/v1/templates/{id}', params] as const
}

export function useGetV1TemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TemplatesIdKey() {
  return ['v1', '/v1/templates/{id}', 'POST'] as const
}

export function usePostV1TemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TemplatesIdKey() {
  return ['v1', '/v1/templates/{id}', 'DELETE'] as const
}

export function useDeleteV1TemplatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TemplatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TemplatesCategoriesKey() {
  return ['v1', '/v1/templates/categories'] as const
}

export function useGetV1TemplatesCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.templates.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.templates.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.templates.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.templates.categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.templates.categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesCategoriesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.templates.categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates.categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TemplatesKey(options?: Parameters<typeof client.v1.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates', keyArgs] as const
}

export function useGetV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TemplatesKey() {
  return ['v1', '/v1/templates', 'POST'] as const
}

export function usePostV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.templates.post>[0]
      options?: Parameters<typeof client.v1.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.templates.post>[0]
        options?: Parameters<typeof client.v1.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.templates.post>[0]
            options?: Parameters<typeof client.v1.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectsKey(options?: Parameters<typeof client.v1.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/projects', keyArgs] as const
}

export function useGetV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectsKey() {
  return ['v1', '/v1/projects', 'POST'] as const
}

export function usePostV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.projects.post>[0]
      options?: Parameters<typeof client.v1.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.projects.post>[0]
        options?: Parameters<typeof client.v1.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.projects.post>[0]
            options?: Parameters<typeof client.v1.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ProjectsIdKey() {
  return ['v1', '/v1/projects/{id}', 'POST'] as const
}

export function usePostV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.projects>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.projects>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.projects(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ProjectsIdKey() {
  return ['v1', '/v1/projects/{id}', 'DELETE'] as const
}

export function useDeleteV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ProjectMembersKey(
  options: Parameters<(typeof client.v1)['project-members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/project-members', keyArgs] as const
}

export function useGetV1ProjectMembers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['project-members']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['project-members'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectMembers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['project-members']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectMembersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['project-members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['project-members'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ProjectMembersIdKey() {
  return ['v1', '/v1/project-members/{id}', 'DELETE'] as const
}

export function useDeleteV1ProjectMembersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['project-members']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['project-members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['project-members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ProjectMembersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['project-members']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['project-members']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['project-members'](params).delete(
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

export function getPostV1PiecesKey() {
  return ['v1', '/v1/pieces', 'POST'] as const
}

export function usePostV1Pieces<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.pieces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.pieces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.pieces.post>[0]
      options?: Parameters<typeof client.v1.pieces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PiecesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.pieces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.pieces.post>[0]
        options?: Parameters<typeof client.v1.pieces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.pieces.post>[0]
            options?: Parameters<typeof client.v1.pieces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.pieces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GitReposKey() {
  return ['v1', '/v1/git-repos', 'POST'] as const
}

export function usePostV1GitRepos<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['git-repos']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['git-repos']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['git-repos']['post']>[0]
      options?: Parameters<(typeof client.v1)['git-repos']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GitReposKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['git-repos']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['git-repos']['post']>[0]
        options?: Parameters<(typeof client.v1)['git-repos']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['git-repos']['post']>[0]
            options?: Parameters<(typeof client.v1)['git-repos']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['git-repos'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EventDestinationsKey(
  options?: Parameters<(typeof client.v1)['event-destinations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/event-destinations', keyArgs] as const
}

export function useGetV1EventDestinations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['event-destinations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['event-destinations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EventDestinations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['event-destinations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EventDestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['event-destinations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['event-destinations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ProjectRolesIdProjectMembersKey(
  params: Parameters<(typeof client.v1)['project-roles']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/project-roles/{id}/project-members', params, keyArgs] as const
}

export function useGetV1ProjectRolesIdProjectMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['project-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectRolesIdProjectMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['project-roles'](params)['project-members'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ProjectRolesIdProjectMembers<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['project-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ProjectRolesIdProjectMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['project-roles']>['project-members']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['project-roles'](params)['project-members'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ProjectReleasesKey() {
  return ['v1', '/v1/project-releases', 'POST'] as const
}

export function usePostV1ProjectReleases<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['project-releases']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['project-releases']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['project-releases']['post']>[0]
      options?: Parameters<(typeof client.v1)['project-releases']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ProjectReleasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['project-releases']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['project-releases']['post']>[0]
        options?: Parameters<(typeof client.v1)['project-releases']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['project-releases']['post']>[0]
            options?: Parameters<(typeof client.v1)['project-releases']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['project-releases'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1GlobalConnectionsKey(
  options?: Parameters<(typeof client.v1)['global-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/global-connections', keyArgs] as const
}

export function useGetV1GlobalConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['global-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GlobalConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['global-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1GlobalConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['global-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1GlobalConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['global-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['global-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1GlobalConnectionsKey() {
  return ['v1', '/v1/global-connections', 'POST'] as const
}

export function usePostV1GlobalConnections<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['global-connections']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['global-connections']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['global-connections']['post']>[0]
      options?: Parameters<(typeof client.v1)['global-connections']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GlobalConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['global-connections']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['global-connections']['post']>[0]
        options?: Parameters<(typeof client.v1)['global-connections']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['global-connections']['post']>[0]
            options?: Parameters<(typeof client.v1)['global-connections']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['global-connections'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GlobalConnectionsIdKey() {
  return ['v1', '/v1/global-connections/{id}', 'POST'] as const
}

export function usePostV1GlobalConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['global-connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GlobalConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['global-connections'](params).post(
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

export function getDeleteV1GlobalConnectionsIdKey() {
  return ['v1', '/v1/global-connections/{id}', 'DELETE'] as const
}

export function useDeleteV1GlobalConnectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['global-connections']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1GlobalConnectionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['global-connections']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['global-connections']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['global-connections'](params).delete(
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

export function getPostV1EmbedSubdomainAllowedEmbedOriginsKey() {
  return ['v1', '/v1/embed-subdomain/allowed-embed-origins', 'POST'] as const
}

export function usePostV1EmbedSubdomainAllowedEmbedOrigins<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>[0]
      options?: Parameters<
        (typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmbedSubdomainAllowedEmbedOriginsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']>[0]
        options?: Parameters<
          (typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']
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
              (typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1)['embed-subdomain']['allowed-embed-origins']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['embed-subdomain']['allowed-embed-origins'].post(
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

export function getGetV1AgentsConversationsKey(
  options?: Parameters<typeof client.v1.agents.conversations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/agents/conversations', keyArgs] as const
}

export function useGetV1AgentsConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.agents.conversations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agents.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.agents.conversations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.conversations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.agents.conversations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.agents.conversations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsConversationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.agents.conversations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.conversations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AgentsConversationsKey() {
  return ['v1', '/v1/agents/conversations', 'POST'] as const
}

export function usePostV1AgentsConversations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.agents.conversations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.agents.conversations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.agents.conversations.post>[0]
      options?: Parameters<typeof client.v1.agents.conversations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentsConversationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.agents.conversations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.agents.conversations.post>[0]
        options?: Parameters<typeof client.v1.agents.conversations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.agents.conversations.post>[0]
            options?: Parameters<typeof client.v1.agents.conversations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents.conversations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentsConversationsIdKey(
  params: Parameters<typeof client.v1.agents.conversations>[0],
) {
  return ['v1', '/v1/agents/conversations/{id}', params] as const
}

export function useGetV1AgentsConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsConversationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsConversationsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents.conversations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AgentsConversationsIdKey() {
  return ['v1', '/v1/agents/conversations/{id}', 'POST'] as const
}

export function usePostV1AgentsConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentsConversationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents
          .conversations(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AgentsConversationsIdKey() {
  return ['v1', '/v1/agents/conversations/{id}', 'DELETE'] as const
}

export function useDeleteV1AgentsConversationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AgentsConversationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents
          .conversations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AgentsConversationsIdMessagesKey(
  params: Parameters<typeof client.v1.agents.conversations>[0],
) {
  return ['v1', '/v1/agents/conversations/{id}/messages', params] as const
}

export function useGetV1AgentsConversationsIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsConversationsIdMessagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents
          .conversations(params)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AgentsConversationsIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents.conversations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AgentsConversationsIdMessagesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.agents
          .conversations(params)
          .messages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AgentsConversationsIdMessagesKey() {
  return ['v1', '/v1/agents/conversations/{id}/messages', 'POST'] as const
}

export function usePostV1AgentsConversationsIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.agents.conversations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.agents.conversations>['messages']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentsConversationsIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.agents.conversations>['messages']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.agents.conversations>['messages']['post']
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
              ReturnType<typeof client.v1.agents.conversations>['messages']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.agents.conversations>['messages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents
          .conversations(params)
          .messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AgentsToolApprovalsGateIdKey() {
  return ['v1', '/v1/agents/tool-approvals/{gateId}', 'POST'] as const
}

export function usePostV1AgentsToolApprovalsGateId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.agents)['tool-approvals']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AgentsToolApprovalsGateIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1.agents)['tool-approvals']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.agents['tool-approvals'](params).post(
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

export function getPostV1PlatformConfigurationsKey() {
  return ['v1', '/v1/platform-configurations', 'POST'] as const
}

export function usePostV1PlatformConfigurations<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-configurations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-configurations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['platform-configurations']['post']>[0]
      options?: Parameters<(typeof client.v1)['platform-configurations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PlatformConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['platform-configurations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['platform-configurations']['post']>[0]
        options?: Parameters<(typeof client.v1)['platform-configurations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['platform-configurations']['post']>[0]
            options?: Parameters<(typeof client.v1)['platform-configurations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['platform-configurations'].post(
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

export function getGetV1AiProvidersConfigsKey() {
  return ['v1', '/v1/ai-providers/configs'] as const
}

export function useGetV1AiProvidersConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['ai-providers']['configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersConfigsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-providers'].configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiProvidersConfigs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['ai-providers']['configs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersConfigsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-providers']['configs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-providers'].configs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AiProvidersConfigsIdModelsKey(
  params: Parameters<(typeof client.v1)['ai-providers']['configs']>[0],
) {
  return ['v1', '/v1/ai-providers/configs/{id}/models', params] as const
}

export function useGetV1AiProvidersConfigsIdModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-providers']['configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersConfigsIdModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-providers']
          .configs(params)
          .models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiProvidersConfigsIdModels<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-providers']['configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersConfigsIdModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1)['ai-providers']['configs']>['models']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-providers']
          .configs(params)
          .models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AiProvidersConfigsIdSuggestedModelsKey(
  params: Parameters<(typeof client.v1)['ai-providers']['configs']>[0],
) {
  return ['v1', '/v1/ai-providers/configs/{id}/suggested-models', params] as const
}

export function useGetV1AiProvidersConfigsIdSuggestedModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-providers']['configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersConfigsIdSuggestedModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-providers']
          .configs(params)
          ['suggested-models'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiProvidersConfigsIdSuggestedModels<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-providers']['configs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersConfigsIdSuggestedModelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v1)['ai-providers']['configs']>['suggested-models']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-providers']
          .configs(params)
          ['suggested-models'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AiProvidersModelOptionsPlatformKey(
  options: Parameters<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai-providers/model-options/platform', keyArgs] as const
}

export function useGetV1AiProvidersModelOptionsPlatform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersModelOptionsPlatformKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['ai-providers']['model-options'].platform.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiProvidersModelOptionsPlatform<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiProvidersModelOptionsPlatformKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-providers']['model-options']['platform']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1['ai-providers']['model-options'].platform.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AiProvidersKey() {
  return ['v1', '/v1/ai-providers', 'POST'] as const
}

export function usePostV1AiProviders<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-providers']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-providers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['ai-providers']['post']>[0]
      options?: Parameters<(typeof client.v1)['ai-providers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AiProvidersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-providers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['ai-providers']['post']>[0]
        options?: Parameters<(typeof client.v1)['ai-providers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['ai-providers']['post']>[0]
            options?: Parameters<(typeof client.v1)['ai-providers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['ai-providers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AiProvidersIdRecheckKey() {
  return ['v1', '/v1/ai-providers/{id}/recheck', 'POST'] as const
}

export function usePostV1AiProvidersIdRecheck<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-providers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AiProvidersIdRecheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['ai-providers']>['recheck']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['ai-providers'](params).recheck.post(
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

export function getPostV1AiProvidersIdKey() {
  return ['v1', '/v1/ai-providers/{id}', 'POST'] as const
}

export function usePostV1AiProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-providers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AiProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['ai-providers'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AiProvidersIdKey() {
  return ['v1', '/v1/ai-providers/{id}', 'DELETE'] as const
}

export function useDeleteV1AiProvidersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-providers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AiProvidersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-providers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-providers']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['ai-providers'](params).delete(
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

export function getGetV1PlatformModelTiersAdminKey() {
  return ['v1', '/v1/platform-model-tiers/admin'] as const
}

export function useGetV1PlatformModelTiersAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['platform-model-tiers']['admin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PlatformModelTiersAdminKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['platform-model-tiers'].admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1PlatformModelTiersAdmin<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['platform-model-tiers']['admin']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1PlatformModelTiersAdminKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['admin']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['platform-model-tiers'].admin.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PlatformModelTiersKey() {
  return ['v1', '/v1/platform-model-tiers', 'POST'] as const
}

export function usePostV1PlatformModelTiers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[0]
      options?: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PlatformModelTiersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[0]
        options?: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[0]
            options?: Parameters<(typeof client.v1)['platform-model-tiers']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['platform-model-tiers'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PlatformModelTiersReorderKey() {
  return ['v1', '/v1/platform-model-tiers/reorder', 'POST'] as const
}

export function usePostV1PlatformModelTiersReorder<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['reorder']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['reorder']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[0]
      options?: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PlatformModelTiersReorderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['platform-model-tiers']['reorder']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[0]
        options?: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[0]
            options?: Parameters<(typeof client.v1)['platform-model-tiers']['reorder']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['platform-model-tiers'].reorder.post(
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

export function getPostV1PlatformModelTiersIdKey() {
  return ['v1', '/v1/platform-model-tiers/{id}', 'POST'] as const
}

export function usePostV1PlatformModelTiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['platform-model-tiers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PlatformModelTiersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['platform-model-tiers'](params).post(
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

export function getDeleteV1PlatformModelTiersIdKey() {
  return ['v1', '/v1/platform-model-tiers/{id}', 'DELETE'] as const
}

export function useDeleteV1PlatformModelTiersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['platform-model-tiers']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1PlatformModelTiersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v1)['platform-model-tiers']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['platform-model-tiers'](params).delete(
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

export function getGetV1AiToolsKey() {
  return ['v1', '/v1/ai-tools'] as const
}

export function useGetV1AiTools<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['ai-tools']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AiToolsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-tools'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiTools<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['ai-tools']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1AiToolsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<(typeof client.v1)['ai-tools']['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-tools'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AiToolsKey() {
  return ['v1', '/v1/ai-tools', 'POST'] as const
}

export function usePostV1AiTools<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['ai-tools']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['ai-tools']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['ai-tools']['post']>[0]
      options?: Parameters<(typeof client.v1)['ai-tools']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AiToolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<(typeof client.v1)['ai-tools']['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['ai-tools']['post']>[0]
        options?: Parameters<(typeof client.v1)['ai-tools']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['ai-tools']['post']>[0]
            options?: Parameters<(typeof client.v1)['ai-tools']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['ai-tools'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AiToolsIdKey() {
  return ['v1', '/v1/ai-tools/{id}', 'POST'] as const
}

export function usePostV1AiToolsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-tools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AiToolsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['ai-tools'](params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AiToolsIdKey() {
  return ['v1', '/v1/ai-tools/{id}', 'DELETE'] as const
}

export function useDeleteV1AiToolsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-tools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AiToolsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['ai-tools']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['ai-tools']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['ai-tools'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AiUsageOverviewKey(
  options: Parameters<(typeof client.v1)['ai-usage']['overview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai-usage/overview', keyArgs] as const
}

export function useGetV1AiUsageOverview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['ai-usage']['overview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiUsageOverviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-usage'].overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiUsageOverview<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['ai-usage']['overview']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiUsageOverviewKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-usage']['overview']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-usage'].overview.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AiUsageItemsKey(
  options: Parameters<(typeof client.v1)['ai-usage']['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai-usage/items', keyArgs] as const
}

export function useGetV1AiUsageItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['ai-usage']['items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiUsageItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-usage'].items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiUsageItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v1)['ai-usage']['items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiUsageItemsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['ai-usage']['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-usage'].items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AiUsageItemsDimensionIdKey(
  params: Parameters<(typeof client.v1)['ai-usage']['items']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['ai-usage']['items']>>[0],
  options: Parameters<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/ai-usage/items/{dimension}/{id}', params, params2, keyArgs] as const
}

export function useGetV1AiUsageItemsDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-usage']['items']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['ai-usage']['items']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiUsageItemsDimensionIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-usage']
          .items(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AiUsageItemsDimensionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['ai-usage']['items']>[0],
  params2: Parameters<ReturnType<(typeof client.v1)['ai-usage']['items']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AiUsageItemsDimensionIdKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client.v1)['ai-usage']['items']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['ai-usage']
          .items(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
