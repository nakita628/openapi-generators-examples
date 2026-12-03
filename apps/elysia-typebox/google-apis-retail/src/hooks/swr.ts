import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2alphaKey() {
  return ['v2alpha'] as const
}

export function getGetV2alphaNameKey(params: Parameters<typeof client.v2alpha>[0]) {
  return ['v2alpha', '/v2alpha/{name}', params] as const
}

export function useGetV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2alphaNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2alphaNameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2alphaNameKey() {
  return ['v2alpha', '/v2alpha/{name}', 'POST'] as const
}

export function usePostV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2alpha(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2alphaNameKey() {
  return ['v2alpha', '/v2alpha/{name}', 'DELETE'] as const
}

export function useDeleteV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2alphaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2alpha(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2alphaNameKey() {
  return ['v2alpha', '/v2alpha/{name}', 'PATCH'] as const
}

export function usePatchV2alphaName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2alpha>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2alphaNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2alpha(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2alphaNameOperationsKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{name}/operations', params, keyArgs] as const
}

export function useGetV2alphaNameOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaNameOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaNameOperations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['operations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaNameOperationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['operations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).operations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2alphaParentCatalogsKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['catalogs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/catalogs', params, keyArgs] as const
}

export function useGetV2alphaParentCatalogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['catalogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentCatalogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaParentCatalogs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['catalogs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentCatalogsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['catalogs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).catalogs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2alphaParentCompletionDataImportKey() {
  return ['v2alpha', '/v2alpha/{parent}/completionData:import', 'POST'] as const
}

export function usePostV2alphaParentCompletionDataImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['completionData:import']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['completionData:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentCompletionDataImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['completionData:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['completionData:import']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2alpha>['completionData:import']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          ['completionData:import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2alphaParentControlsKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/controls', params, keyArgs] as const
}

export function useGetV2alphaParentControls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentControlsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).controls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaParentControls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentControlsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).controls.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2alphaParentControlsKey() {
  return ['v2alpha', '/v2alpha/{parent}/controls', 'POST'] as const
}

export function usePostV2alphaParentControls<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentControlsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['controls']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['controls']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2alpha(params).controls.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2alphaParentMerchantCenterAccountLinksKey(
  params: Parameters<typeof client.v2alpha>[0],
) {
  return ['v2alpha', '/v2alpha/{parent}/merchantCenterAccountLinks', params] as const
}

export function useGetV2alphaParentMerchantCenterAccountLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentMerchantCenterAccountLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2alpha(params)
          .merchantCenterAccountLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaParentMerchantCenterAccountLinks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentMerchantCenterAccountLinksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['merchantCenterAccountLinks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2alpha(params)
          .merchantCenterAccountLinks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2alphaParentModelsKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/models', params, keyArgs] as const
}

export function useGetV2alphaParentModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaParentModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['models']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentModelsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2alphaParentModelsKey() {
  return ['v2alpha', '/v2alpha/{parent}/models', 'POST'] as const
}

export function usePostV2alphaParentModels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['models']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['models']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2alpha(params).models.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2alphaParentProductsKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['products']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/products', params, keyArgs] as const
}

export function useGetV2alphaParentProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaParentProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['products']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentProductsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2alphaParentProductsKey() {
  return ['v2alpha', '/v2alpha/{parent}/products', 'POST'] as const
}

export function usePostV2alphaParentProducts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['products']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2alpha(params).products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2alphaParentProductsImportKey() {
  return ['v2alpha', '/v2alpha/{parent}/products:import', 'POST'] as const
}

export function usePostV2alphaParentProductsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:import']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentProductsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['products:import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          ['products:import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2alphaParentProductsPurgeKey() {
  return ['v2alpha', '/v2alpha/{parent}/products:purge', 'POST'] as const
}

export function usePostV2alphaParentProductsPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:purge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentProductsPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['products:purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['products:purge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          ['products:purge'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2alphaParentServingConfigsKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/servingConfigs', params, keyArgs] as const
}

export function useGetV2alphaParentServingConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentServingConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).servingConfigs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaParentServingConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentServingConfigsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2alpha(params).servingConfigs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2alphaParentServingConfigsKey() {
  return ['v2alpha', '/v2alpha/{parent}/servingConfigs', 'POST'] as const
}

export function usePostV2alphaParentServingConfigs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentServingConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['servingConfigs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          .servingConfigs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2alphaParentUserEventsCollectKey(
  params: Parameters<typeof client.v2alpha>[0],
  options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2alpha', '/v2alpha/{parent}/userEvents:collect', params, keyArgs] as const
}

export function useGetV2alphaParentUserEventsCollect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentUserEventsCollectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2alpha(params)
          ['userEvents:collect'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2alphaParentUserEventsCollect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2alphaParentUserEventsCollectKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:collect']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .v2alpha(params)
          ['userEvents:collect'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2alphaParentUserEventsImportKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:import', 'POST'] as const
}

export function usePostV2alphaParentUserEventsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentUserEventsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          ['userEvents:import'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2alphaParentUserEventsPurgeKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:purge', 'POST'] as const
}

export function usePostV2alphaParentUserEventsPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentUserEventsPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:purge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          ['userEvents:purge'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2alphaParentUserEventsRejoinKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:rejoin', 'POST'] as const
}

export function usePostV2alphaParentUserEventsRejoin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentUserEventsRejoinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:rejoin']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          ['userEvents:rejoin'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2alphaParentUserEventsWriteKey() {
  return ['v2alpha', '/v2alpha/{parent}/userEvents:write', 'POST'] as const
}

export function usePostV2alphaParentUserEventsWrite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2alpha>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2alphaParentUserEventsWriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2alpha>['userEvents:write']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v2alpha(params)
          ['userEvents:write'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
