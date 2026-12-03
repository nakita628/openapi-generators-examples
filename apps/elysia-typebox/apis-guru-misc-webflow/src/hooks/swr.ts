import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppClientsKey() {
  return ['appClients'] as const
}

export function getAssetsKey() {
  return ['assets'] as const
}

export function getDatasetsKey() {
  return ['datasets'] as const
}

export function getDeploymentEnvironmentsKey() {
  return ['deploymentEnvironments'] as const
}

export function getDocumentsKey() {
  return ['documents'] as const
}

export function getLogsKey() {
  return ['logs'] as const
}

export function getModelsKey() {
  return ['models'] as const
}

export function getOrganizationsKey() {
  return ['organizations'] as const
}

export function getPaymentMethodsKey() {
  return ['paymentMethods'] as const
}

export function getPlansKey() {
  return ['plans'] as const
}

export function getPredictionsKey() {
  return ['predictions'] as const
}

export function getProfilesKey() {
  return ['profiles'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getSignupKey() {
  return ['signup'] as const
}

export function getTransitionsKey() {
  return ['transitions'] as const
}

export function getUsersKey() {
  return ['users'] as const
}

export function getWorkflowsKey() {
  return ['workflows'] as const
}

export function getGetAppClientsKey(options?: Parameters<typeof client.appClients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['appClients', '/appClients', keyArgs] as const
}

export function useGetAppClients<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.appClients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppClients<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.appClients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.appClients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appClients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppClientsKey() {
  return ['appClients', '/appClients', 'POST'] as const
}

export function usePostAppClients<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.appClients.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.appClients.post>[0]
      options: Parameters<typeof client.appClients.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.appClients.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.appClients.post>[0]
        options: Parameters<typeof client.appClients.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.appClients.post>[0]
            options: Parameters<typeof client.appClients.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.appClients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAppClientsKey() {
  return ['appClients', '/appClients', 'OPTIONS'] as const
}

export function useOptionsAppClients<
  TError = Exclude<Awaited<ReturnType<typeof client.appClients.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.appClients.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.appClients.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAppClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.appClients.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.appClients.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.appClients.options>[0] } },
      ) => {
        const { data, error } = await client.appClients.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteAppClientsAppClientIdKey() {
  return ['appClients', '/appClients/{appClientId}', 'DELETE'] as const
}

export function useDeleteAppClientsAppClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.appClients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.appClients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.appClients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.appClients>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppClientsAppClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.appClients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.appClients>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.appClients>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.appClients>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.appClients>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.appClients(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAppClientsAppClientIdKey() {
  return ['appClients', '/appClients/{appClientId}', 'OPTIONS'] as const
}

export function useOptionsAppClientsAppClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.appClients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.appClients>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.appClients>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAppClientsAppClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.appClients>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.appClients>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.appClients>['options']>[0] } },
      ) => {
        const { data, error } = await client.appClients(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAppClientsAppClientIdKey() {
  return ['appClients', '/appClients/{appClientId}', 'PATCH'] as const
}

export function usePatchAppClientsAppClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.appClients>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.appClients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.appClients>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.appClients>['patch']>[0]
        options: Parameters<ReturnType<typeof client.appClients>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAppClientsAppClientIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.appClients>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.appClients>['patch']>[0]
        options: Parameters<ReturnType<typeof client.appClients>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.appClients>['patch']>[0]
            options: Parameters<ReturnType<typeof client.appClients>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.appClients(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssetsKey(options?: Parameters<typeof client.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['assets', '/assets', keyArgs] as const
}

export function useGetAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.assets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.assets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAssetsKey() {
  return ['assets', '/assets', 'POST'] as const
}

export function usePostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.assets.post>[0]
      options: Parameters<typeof client.assets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.assets.post>[0]
        options: Parameters<typeof client.assets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.assets.post>[0]
            options: Parameters<typeof client.assets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAssetsKey() {
  return ['assets', '/assets', 'OPTIONS'] as const
}

export function useOptionsAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.assets.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.assets.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.assets.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAssetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.assets.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.assets.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.assets.options>[0] } },
      ) => {
        const { data, error } = await client.assets.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAssetsAssetIdKey(params: Parameters<typeof client.assets>[0]) {
  return ['assets', '/assets/{assetId}', params] as const
}

export function useGetAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssetsAssetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.assets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAssetsAssetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.assets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteAssetsAssetIdKey() {
  return ['assets', '/assets/{assetId}', 'DELETE'] as const
}

export function useDeleteAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAssetsAssetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.assets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.assets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsAssetsAssetIdKey() {
  return ['assets', '/assets/{assetId}', 'OPTIONS'] as const
}

export function useOptionsAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.assets>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsAssetsAssetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.assets>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.assets>['options']>[0] } },
      ) => {
        const { data, error } = await client.assets(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchAssetsAssetIdKey() {
  return ['assets', '/assets/{assetId}', 'PATCH'] as const
}

export function usePatchAssetsAssetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.assets>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.assets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assets>['patch']>[0]
        options: Parameters<ReturnType<typeof client.assets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchAssetsAssetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.assets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.assets>['patch']>[0]
        options: Parameters<ReturnType<typeof client.assets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.assets>['patch']>[0]
            options: Parameters<ReturnType<typeof client.assets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.assets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsKey(options?: Parameters<typeof client.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets', keyArgs] as const
}

export function useGetDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDatasetsKey() {
  return ['datasets', '/datasets', 'POST'] as const
}

export function usePostDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.datasets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.datasets.post>[0]
      options: Parameters<typeof client.datasets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.datasets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.datasets.post>[0]
        options: Parameters<typeof client.datasets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.datasets.post>[0]
            options: Parameters<typeof client.datasets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsDatasetsKey() {
  return ['datasets', '/datasets', 'OPTIONS'] as const
}

export function useOptionsDatasets<
  TError = Exclude<Awaited<ReturnType<typeof client.datasets.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.datasets.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.datasets.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsDatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.datasets.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.datasets.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.datasets.options>[0] } },
      ) => {
        const { data, error } = await client.datasets.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDatasetsDatasetIdKey(params: Parameters<typeof client.datasets>[0]) {
  return ['datasets', '/datasets/{datasetId}', params] as const
}

export function useGetDatasetsDatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDatasetsDatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDatasetsDatasetIdKey() {
  return ['datasets', '/datasets/{datasetId}', 'DELETE'] as const
}

export function useDeleteDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.datasets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsDatasetsDatasetIdKey() {
  return ['datasets', '/datasets/{datasetId}', 'OPTIONS'] as const
}

export function useOptionsDatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.datasets>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.datasets>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.datasets>['options']>[0] } },
      ) => {
        const { data, error } = await client.datasets(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDatasetsDatasetIdKey() {
  return ['datasets', '/datasets/{datasetId}', 'PATCH'] as const
}

export function usePatchDatasetsDatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasets>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasets>['patch']>[0]
        options: Parameters<ReturnType<typeof client.datasets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.datasets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.datasets>['patch']>[0]
        options: Parameters<ReturnType<typeof client.datasets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.datasets>['patch']>[0]
            options: Parameters<ReturnType<typeof client.datasets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.datasets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentEnvironmentsKey(
  options?: Parameters<typeof client.deploymentEnvironments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deploymentEnvironments', '/deploymentEnvironments', keyArgs] as const
}

export function useGetDeploymentEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deploymentEnvironments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentEnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.deploymentEnvironments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentEnvironments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentEnvironments<
  TError = Exclude<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.deploymentEnvironments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.deploymentEnvironments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentEnvironmentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.deploymentEnvironments.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentEnvironments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsDeploymentEnvironmentsKey() {
  return ['deploymentEnvironments', '/deploymentEnvironments', 'OPTIONS'] as const
}

export function useOptionsDeploymentEnvironments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.deploymentEnvironments.options>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.deploymentEnvironments.options>>,
      { error: null }
    >['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.deploymentEnvironments.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsDeploymentEnvironmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.deploymentEnvironments.options>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.deploymentEnvironments.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.deploymentEnvironments.options>[0] } },
      ) => {
        const { data, error } = await client.deploymentEnvironments.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDeploymentEnvironmentsDeploymentEnvironmentIdKey(
  params: Parameters<typeof client.deploymentEnvironments>[0],
) {
  return [
    'deploymentEnvironments',
    '/deploymentEnvironments/{deploymentEnvironmentId}',
    params,
  ] as const
}

export function useGetDeploymentEnvironmentsDeploymentEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentEnvironments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentEnvironmentsDeploymentEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentEnvironments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDeploymentEnvironmentsDeploymentEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentEnvironments>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDeploymentEnvironmentsDeploymentEnvironmentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.deploymentEnvironments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsDeploymentEnvironmentsDeploymentEnvironmentIdKey() {
  return [
    'deploymentEnvironments',
    '/deploymentEnvironments/{deploymentEnvironmentId}',
    'OPTIONS',
  ] as const
}

export function useOptionsDeploymentEnvironmentsDeploymentEnvironmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deploymentEnvironments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsDeploymentEnvironmentsDeploymentEnvironmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.deploymentEnvironments>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.deploymentEnvironments>['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.deploymentEnvironments(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentsKey(options?: Parameters<typeof client.documents.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['documents', '/documents', keyArgs] as const
}

export function useGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDocumentsKey() {
  return ['documents', '/documents', 'POST'] as const
}

export function usePostDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.documents.post>[0]
      options: Parameters<typeof client.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.documents.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.documents.post>[0]
        options: Parameters<typeof client.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.documents.post>[0]
            options: Parameters<typeof client.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDocumentsKey() {
  return ['documents', '/documents', 'DELETE'] as const
}

export function useDeleteDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.delete>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.delete>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.documents.delete>[0]
      options?: Parameters<typeof client.documents.delete>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.documents.delete>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.documents.delete>[0]
        options?: Parameters<typeof client.documents.delete>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.documents.delete>[0]
            options?: Parameters<typeof client.documents.delete>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsDocumentsKey() {
  return ['documents', '/documents', 'OPTIONS'] as const
}

export function useOptionsDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.documents.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.documents.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.documents.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.documents.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.documents.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.documents.options>[0] } },
      ) => {
        const { data, error } = await client.documents.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDocumentsDocumentIdKey(params: Parameters<typeof client.documents>[0]) {
  return ['documents', '/documents/{documentId}', params] as const
}

export function useGetDocumentsDocumentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentsDocumentId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentsDocumentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteDocumentsDocumentIdKey() {
  return ['documents', '/documents/{documentId}', 'DELETE'] as const
}

export function useDeleteDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.documents>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.documents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsDocumentsDocumentIdKey() {
  return ['documents', '/documents/{documentId}', 'OPTIONS'] as const
}

export function useOptionsDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.documents>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.documents>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.documents>['options']>[0] } },
      ) => {
        const { data, error } = await client.documents(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDocumentsDocumentIdKey() {
  return ['documents', '/documents/{documentId}', 'PATCH'] as const
}

export function usePatchDocumentsDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
        options: Parameters<ReturnType<typeof client.documents>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDocumentsDocumentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.documents>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
        options: Parameters<ReturnType<typeof client.documents>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.documents>['patch']>[0]
            options: Parameters<ReturnType<typeof client.documents>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.documents(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsKey(options?: Parameters<typeof client.logs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['logs', '/logs', keyArgs] as const
}

export function useGetLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsLogsKey() {
  return ['logs', '/logs', 'OPTIONS'] as const
}

export function useOptionsLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.logs.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.logs.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.logs.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.logs.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.logs.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.logs.options>[0] } },
      ) => {
        const { data, error } = await client.logs.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLogsLogIdKey(params: Parameters<typeof client.logs>[0]) {
  return ['logs', '/logs/{logId}', params] as const
}

export function useGetLogsLogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsLogIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLogsLogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetLogsLogIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.logs>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsLogsLogIdKey() {
  return ['logs', '/logs/{logId}', 'OPTIONS'] as const
}

export function useOptionsLogsLogId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.logs>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.logs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.logs>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsLogsLogIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.logs>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.logs>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.logs>['options']>[0] } },
      ) => {
        const { data, error } = await client.logs(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetModelsKey(options?: Parameters<typeof client.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models', keyArgs] as const
}

export function useGetModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostModelsKey() {
  return ['models', '/models', 'POST'] as const
}

export function usePostModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.models.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.models.post>[0]
      options: Parameters<typeof client.models.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.models.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.models.post>[0]
        options: Parameters<typeof client.models.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.models.post>[0]
            options: Parameters<typeof client.models.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.models.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsModelsKey() {
  return ['models', '/models', 'OPTIONS'] as const
}

export function useOptionsModels<
  TError = Exclude<Awaited<ReturnType<typeof client.models.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.models.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.models.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.models.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.models.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.models.options>[0] } },
      ) => {
        const { data, error } = await client.models.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetModelsModelIdKey(params: Parameters<typeof client.models>[0]) {
  return ['models', '/models/{modelId}', params] as const
}

export function useGetModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsModelIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteModelsModelIdKey() {
  return ['models', '/models/{modelId}', 'DELETE'] as const
}

export function useDeleteModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.models>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.models>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.models(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsModelsModelIdKey() {
  return ['models', '/models/{modelId}', 'OPTIONS'] as const
}

export function useOptionsModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.models>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.models>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.models>['options']>[0] } },
      ) => {
        const { data, error } = await client.models(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchModelsModelIdKey() {
  return ['models', '/models/{modelId}', 'PATCH'] as const
}

export function usePatchModelsModelId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['patch']>[0]
        options: Parameters<ReturnType<typeof client.models>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchModelsModelIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['patch']>[0]
        options: Parameters<ReturnType<typeof client.models>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.models>['patch']>[0]
            options: Parameters<ReturnType<typeof client.models>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.models(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetModelsModelIdDataBundlesKey(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['dataBundles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models/{modelId}/dataBundles', params, keyArgs] as const
}

export function useGetModelsModelIdDataBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.models>['dataBundles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsModelIdDataBundlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models(params).dataBundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetModelsModelIdDataBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.models>['dataBundles']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsModelIdDataBundlesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models(params).dataBundles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostModelsModelIdDataBundlesKey() {
  return ['models', '/models/{modelId}/dataBundles', 'POST'] as const
}

export function usePostModelsModelIdDataBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[0]
        options: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostModelsModelIdDataBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[0]
        options: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[0]
            options: Parameters<ReturnType<typeof client.models>['dataBundles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.models(params).dataBundles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsModelsModelIdDataBundlesKey() {
  return ['models', '/models/{modelId}/dataBundles', 'OPTIONS'] as const
}

export function useOptionsModelsModelIdDataBundles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.models>['dataBundles']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsModelsModelIdDataBundlesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['dataBundles']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.models>['dataBundles']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.models>['dataBundles']['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.models(params).dataBundles.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteModelsModelIdDataBundlesDataBundleIdKey() {
  return ['models', '/models/{modelId}/dataBundles/{dataBundleId}', 'DELETE'] as const
}

export function useDeleteModelsModelIdDataBundlesDataBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteModelsModelIdDataBundlesDataBundleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']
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
              ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.models>['dataBundles']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .models(params)
          .dataBundles(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsModelsModelIdDataBundlesDataBundleIdKey() {
  return ['models', '/models/{modelId}/dataBundles/{dataBundleId}', 'OPTIONS'] as const
}

export function useOptionsModelsModelIdDataBundlesDataBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsModelsModelIdDataBundlesDataBundleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.models>['dataBundles']>['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client
          .models(params)
          .dataBundles(params2)
          .options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchModelsModelIdDataBundlesDataBundleIdKey() {
  return ['models', '/models/{modelId}/dataBundles/{dataBundleId}', 'PATCH'] as const
}

export function usePatchModelsModelIdDataBundlesDataBundleId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['dataBundles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchModelsModelIdDataBundlesDataBundleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']>[1]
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
              ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.models>['dataBundles']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .models(params)
          .dataBundles(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetModelsModelIdTrainingsKey(
  params: Parameters<typeof client.models>[0],
  options?: Parameters<ReturnType<typeof client.models>['trainings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['models', '/models/{modelId}/trainings', params, keyArgs] as const
}

export function useGetModelsModelIdTrainings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.models>['trainings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsModelIdTrainingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models(params).trainings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetModelsModelIdTrainings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.models>['trainings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetModelsModelIdTrainingsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.models(params).trainings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostModelsModelIdTrainingsKey() {
  return ['models', '/models/{modelId}/trainings', 'POST'] as const
}

export function usePostModelsModelIdTrainings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['trainings']['post']>[0]
        options: Parameters<ReturnType<typeof client.models>['trainings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostModelsModelIdTrainingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.models>['trainings']['post']>[0]
        options: Parameters<ReturnType<typeof client.models>['trainings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.models>['trainings']['post']>[0]
            options: Parameters<ReturnType<typeof client.models>['trainings']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.models(params).trainings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsModelsModelIdTrainingsKey() {
  return ['models', '/models/{modelId}/trainings', 'OPTIONS'] as const
}

export function useOptionsModelsModelIdTrainings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.models>['trainings']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsModelsModelIdTrainingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.models>['trainings']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.models>['trainings']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<ReturnType<typeof client.models>['trainings']['options']>[0] }
        },
      ) => {
        const { data, error } = await client.models(params).trainings.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsModelsModelIdTrainingsTrainingIdKey() {
  return ['models', '/models/{modelId}/trainings/{trainingId}', 'OPTIONS'] as const
}

export function useOptionsModelsModelIdTrainingsTrainingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['trainings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.models>['trainings']>['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsModelsModelIdTrainingsTrainingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.models>['trainings']>['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.models>['trainings']>['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client.models(params).trainings(params2).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchModelsModelIdTrainingsTrainingIdKey() {
  return ['models', '/models/{modelId}/trainings/{trainingId}', 'PATCH'] as const
}

export function usePatchModelsModelIdTrainingsTrainingId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.models>[0],
  params2: Parameters<ReturnType<typeof client.models>['trainings']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchModelsModelIdTrainingsTrainingIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[0]
        options: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.models>['trainings']>['patch']>[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.models>['trainings']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .models(params)
          .trainings(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsKey(options?: Parameters<typeof client.organizations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['organizations', '/organizations', keyArgs] as const
}

export function useGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.organizations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOrganizationsKey() {
  return ['organizations', '/organizations', 'POST'] as const
}

export function usePostOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.organizations.post>[0]
      options: Parameters<typeof client.organizations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organizations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.organizations.post>[0]
        options: Parameters<typeof client.organizations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.organizations.post>[0]
            options: Parameters<typeof client.organizations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsOrganizationsKey() {
  return ['organizations', '/organizations', 'OPTIONS'] as const
}

export function useOptionsOrganizations<
  TError = Exclude<Awaited<ReturnType<typeof client.organizations.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.organizations.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.organizations.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsOrganizationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.organizations.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.organizations.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.organizations.options>[0] } },
      ) => {
        const { data, error } = await client.organizations.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOrganizationsOrganizationIdKey(
  params: Parameters<typeof client.organizations>[0],
) {
  return ['organizations', '/organizations/{organizationId}', params] as const
}

export function useGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.organizations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOrganizationsOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.organizations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsOrganizationsOrganizationIdKey() {
  return ['organizations', '/organizations/{organizationId}', 'OPTIONS'] as const
}

export function useOptionsOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.organizations>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsOrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.organizations>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.organizations>['options']>[0] } },
      ) => {
        const { data, error } = await client.organizations(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchOrganizationsOrganizationIdKey() {
  return ['organizations', '/organizations/{organizationId}', 'PATCH'] as const
}

export function usePatchOrganizationsOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
        options: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchOrganizationsOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.organizations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
        options: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.organizations>['patch']>[0]
            options: Parameters<ReturnType<typeof client.organizations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.organizations(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentMethodsKey(options?: Parameters<typeof client.paymentMethods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['paymentMethods', '/paymentMethods', keyArgs] as const
}

export function useGetPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.paymentMethods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentMethodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentMethods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.paymentMethods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentMethodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.paymentMethods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentMethods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPaymentMethodsKey() {
  return ['paymentMethods', '/paymentMethods', 'POST'] as const
}

export function usePostPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paymentMethods.post>[0]
      options: Parameters<typeof client.paymentMethods.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paymentMethods.post>[0]
        options: Parameters<typeof client.paymentMethods.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paymentMethods.post>[0]
            options: Parameters<typeof client.paymentMethods.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentMethods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsPaymentMethodsKey() {
  return ['paymentMethods', '/paymentMethods', 'OPTIONS'] as const
}

export function useOptionsPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.paymentMethods.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsPaymentMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.paymentMethods.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.paymentMethods.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.paymentMethods.options>[0] } },
      ) => {
        const { data, error } = await client.paymentMethods.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentMethodsPaymentMethodIdKey(
  params: Parameters<typeof client.paymentMethods>[0],
) {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', params] as const
}

export function useGetPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentMethods>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentMethodsPaymentMethodIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentMethods(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentMethods>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentMethodsPaymentMethodIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentMethods(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePaymentMethodsPaymentMethodIdKey() {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', 'DELETE'] as const
}

export function useDeletePaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePaymentMethodsPaymentMethodIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.paymentMethods>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentMethods(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsPaymentMethodsPaymentMethodIdKey() {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', 'OPTIONS'] as const
}

export function useOptionsPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.paymentMethods>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsPaymentMethodsPaymentMethodIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.paymentMethods>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: { options?: Parameters<ReturnType<typeof client.paymentMethods>['options']>[0] }
        },
      ) => {
        const { data, error } = await client.paymentMethods(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPaymentMethodsPaymentMethodIdKey() {
  return ['paymentMethods', '/paymentMethods/{paymentMethodId}', 'PATCH'] as const
}

export function usePatchPaymentMethodsPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentMethods>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[0]
        options: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPaymentMethodsPaymentMethodIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentMethods>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[0]
        options: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[0]
            options: Parameters<ReturnType<typeof client.paymentMethods>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentMethods(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansKey(options?: Parameters<typeof client.plans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plans', '/plans', keyArgs] as const
}

export function useGetPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.plans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.plans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsPlansKey() {
  return ['plans', '/plans', 'OPTIONS'] as const
}

export function useOptionsPlans<
  TError = Exclude<Awaited<ReturnType<typeof client.plans.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.plans.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.plans.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.plans.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.plans.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.plans.options>[0] } },
      ) => {
        const { data, error } = await client.plans.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPlansPlanIdKey(params: Parameters<typeof client.plans>[0]) {
  return ['plans', '/plans/{planId}', params] as const
}

export function useGetPlansPlanId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansPlanIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPlansPlanId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.plans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPlansPlanIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.plans>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.plans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsPlansPlanIdKey() {
  return ['plans', '/plans/{planId}', 'OPTIONS'] as const
}

export function useOptionsPlansPlanId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plans>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.plans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.plans>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsPlansPlanIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.plans>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.plans>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.plans>['options']>[0] } },
      ) => {
        const { data, error } = await client.plans(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPredictionsKey(options?: Parameters<typeof client.predictions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['predictions', '/predictions', keyArgs] as const
}

export function useGetPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.predictions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPredictionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.predictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.predictions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPredictionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.predictions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.predictions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPredictionsKey() {
  return ['predictions', '/predictions', 'POST'] as const
}

export function usePostPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.predictions.post>[0]
      options: Parameters<typeof client.predictions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPredictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.predictions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.predictions.post>[0]
        options: Parameters<typeof client.predictions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.predictions.post>[0]
            options: Parameters<typeof client.predictions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.predictions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsPredictionsKey() {
  return ['predictions', '/predictions', 'OPTIONS'] as const
}

export function useOptionsPredictions<
  TError = Exclude<Awaited<ReturnType<typeof client.predictions.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.predictions.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.predictions.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsPredictionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.predictions.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.predictions.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.predictions.options>[0] } },
      ) => {
        const { data, error } = await client.predictions.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetProfilesProfileIdKey(params: Parameters<typeof client.profiles>[0]) {
  return ['profiles', '/profiles/{profileId}', params] as const
}

export function useGetProfilesProfileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilesProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetProfilesProfileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.profiles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetProfilesProfileIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.profiles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsProfilesProfileIdKey() {
  return ['profiles', '/profiles/{profileId}', 'OPTIONS'] as const
}

export function useOptionsProfilesProfileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.profiles>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.profiles>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.profiles>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.profiles>['options']>[0] } },
      ) => {
        const { data, error } = await client.profiles(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchProfilesProfileIdKey() {
  return ['profiles', '/profiles/{profileId}', 'PATCH'] as const
}

export function usePatchProfilesProfileId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.profiles>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.profiles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.profiles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchProfilesProfileIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.profiles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.profiles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.profiles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.profiles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.profiles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.profiles(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecretsKey(options?: Parameters<typeof client.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets', keyArgs] as const
}

export function useGetSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecretsKey() {
  return ['secrets', '/secrets', 'POST'] as const
}

export function usePostSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.secrets.post>[0]
      options: Parameters<typeof client.secrets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.secrets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.secrets.post>[0]
        options: Parameters<typeof client.secrets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.secrets.post>[0]
            options: Parameters<typeof client.secrets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsSecretsKey() {
  return ['secrets', '/secrets', 'OPTIONS'] as const
}

export function useOptionsSecrets<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.secrets.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsSecretsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.secrets.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.secrets.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.secrets.options>[0] } },
      ) => {
        const { data, error } = await client.secrets.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSecretsSecretIdKey() {
  return ['secrets', '/secrets/{secretId}', 'DELETE'] as const
}

export function useDeleteSecretsSecretId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecretsSecretIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.secrets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsSecretsSecretIdKey() {
  return ['secrets', '/secrets/{secretId}', 'OPTIONS'] as const
}

export function useOptionsSecretsSecretId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.secrets>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsSecretsSecretIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.secrets>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.secrets>['options']>[0] } },
      ) => {
        const { data, error } = await client.secrets(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSecretsSecretIdKey() {
  return ['secrets', '/secrets/{secretId}', 'PATCH'] as const
}

export function usePatchSecretsSecretId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.secrets>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.secrets>['patch']>[0]
        options: Parameters<ReturnType<typeof client.secrets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSecretsSecretIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.secrets>['patch']>[0]
        options: Parameters<ReturnType<typeof client.secrets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.secrets>['patch']>[0]
            options: Parameters<ReturnType<typeof client.secrets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSignupKey() {
  return ['signup', '/signup', 'POST'] as const
}

export function usePostSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signup.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.signup.post>[0]
      options: Parameters<typeof client.signup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSignupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.signup.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.signup.post>[0]
        options: Parameters<typeof client.signup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.signup.post>[0]
            options: Parameters<typeof client.signup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.signup.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsSignupKey() {
  return ['signup', '/signup', 'OPTIONS'] as const
}

export function useOptionsSignup<
  TError = Exclude<Awaited<ReturnType<typeof client.signup.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.signup.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.signup.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsSignupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.signup.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.signup.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.signup.options>[0] } },
      ) => {
        const { data, error } = await client.signup.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransitionsKey(options?: Parameters<typeof client.transitions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transitions', '/transitions', keyArgs] as const
}

export function useGetTransitions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.transitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.transitions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTransitionsKey() {
  return ['transitions', '/transitions', 'POST'] as const
}

export function usePostTransitions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.transitions.post>[0]
      options: Parameters<typeof client.transitions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transitions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.transitions.post>[0]
        options: Parameters<typeof client.transitions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.transitions.post>[0]
            options: Parameters<typeof client.transitions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.transitions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsTransitionsKey() {
  return ['transitions', '/transitions', 'OPTIONS'] as const
}

export function useOptionsTransitions<
  TError = Exclude<Awaited<ReturnType<typeof client.transitions.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.transitions.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.transitions.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransitionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.transitions.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.transitions.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.transitions.options>[0] } },
      ) => {
        const { data, error } = await client.transitions.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransitionsTransitionIdKey(params: Parameters<typeof client.transitions>[0]) {
  return ['transitions', '/transitions/{transitionId}', params] as const
}

export function useGetTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsTransitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transitions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsTransitionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteTransitionsTransitionIdKey() {
  return ['transitions', '/transitions/{transitionId}', 'DELETE'] as const
}

export function useDeleteTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transitions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTransitionsTransitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.transitions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.transitions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.transitions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.transitions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transitions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsTransitionsTransitionIdKey() {
  return ['transitions', '/transitions/{transitionId}', 'OPTIONS'] as const
}

export function useOptionsTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transitions>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransitionsTransitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transitions>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.transitions>['options']>[0] } },
      ) => {
        const { data, error } = await client.transitions(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTransitionsTransitionIdKey() {
  return ['transitions', '/transitions/{transitionId}', 'PATCH'] as const
}

export function usePatchTransitionsTransitionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transitions>['patch']>[0]
        options: Parameters<ReturnType<typeof client.transitions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTransitionsTransitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transitions>['patch']>[0]
        options: Parameters<ReturnType<typeof client.transitions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.transitions>['patch']>[0]
            options: Parameters<ReturnType<typeof client.transitions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.transitions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransitionsTransitionIdExecutionsKey(
  params: Parameters<typeof client.transitions>[0],
  options?: Parameters<ReturnType<typeof client.transitions>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['transitions', '/transitions/{transitionId}/executions', params, keyArgs] as const
}

export function useGetTransitionsTransitionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transitions>['executions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsTransitionIdExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions(params).executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitionsTransitionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.transitions>['executions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsTransitionIdExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.transitions(params).executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTransitionsTransitionIdExecutionsKey() {
  return ['transitions', '/transitions/{transitionId}/executions', 'POST'] as const
}

export function usePostTransitionsTransitionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[0]
        options: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransitionsTransitionIdExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[0]
        options: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[0]
            options: Parameters<ReturnType<typeof client.transitions>['executions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .transitions(params)
          .executions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsTransitionsTransitionIdExecutionsKey() {
  return ['transitions', '/transitions/{transitionId}/executions', 'OPTIONS'] as const
}

export function useOptionsTransitionsTransitionIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transitions>['executions']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransitionsTransitionIdExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.transitions>['executions']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.transitions>['executions']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.transitions>['executions']['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.transitions(params).executions.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTransitionsTransitionIdExecutionsExecutionIdKey(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
) {
  return [
    'transitions',
    '/transitions/{transitionId}/executions/{executionId}',
    params,
    params2,
  ] as const
}

export function useGetTransitionsTransitionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsTransitionIdExecutionsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .transitions(params)
          .executions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTransitionsTransitionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTransitionsTransitionIdExecutionsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .transitions(params)
          .executions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getOptionsTransitionsTransitionIdExecutionsExecutionIdKey() {
  return ['transitions', '/transitions/{transitionId}/executions/{executionId}', 'OPTIONS'] as const
}

export function useOptionsTransitionsTransitionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['options']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransitionsTransitionIdExecutionsExecutionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['options']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.transitions>['executions']>['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client
          .transitions(params)
          .executions(params2)
          .options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTransitionsTransitionIdExecutionsExecutionIdKey() {
  return ['transitions', '/transitions/{transitionId}/executions/{executionId}', 'PATCH'] as const
}

export function usePatchTransitionsTransitionIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTransitionsTransitionIdExecutionsExecutionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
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
              ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.transitions>['executions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .transitions(params)
          .executions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTransitionsTransitionIdExecutionsExecutionIdHeartbeatsKey() {
  return [
    'transitions',
    '/transitions/{transitionId}/executions/{executionId}/heartbeats',
    'POST',
  ] as const
}

export function usePostTransitionsTransitionIdExecutionsExecutionIdHeartbeats<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTransitionsTransitionIdExecutionsExecutionIdHeartbeatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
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
              ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .transitions(params)
          .executions(params2)
          .heartbeats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsKey() {
  return [
    'transitions',
    '/transitions/{transitionId}/executions/{executionId}/heartbeats',
    'OPTIONS',
  ] as const
}

export function useOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeats<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.transitions>[0],
  params2: Parameters<ReturnType<typeof client.transitions>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsTransitionsTransitionIdExecutionsExecutionIdHeartbeatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.transitions>['executions']>['heartbeats']['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.transitions>['executions']
              >['heartbeats']['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client
          .transitions(params)
          .executions(params2)
          .heartbeats.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersKey(options?: Parameters<typeof client.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['users', '/users', keyArgs] as const
}

export function useGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostUsersKey() {
  return ['users', '/users', 'POST'] as const
}

export function usePostUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.users.post>[0]
      options: Parameters<typeof client.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.users.post>[0]
        options: Parameters<typeof client.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.users.post>[0]
            options: Parameters<typeof client.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsUsersKey() {
  return ['users', '/users', 'OPTIONS'] as const
}

export function useOptionsUsers<
  TError = Exclude<Awaited<ReturnType<typeof client.users.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.users.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.users.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.users.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.users.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.users.options>[0] } },
      ) => {
        const { data, error } = await client.users.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetUsersUserIdKey(params: Parameters<typeof client.users>[0]) {
  return ['users', '/users/{userId}', params] as const
}

export function useGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUsersUserIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.users>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteUsersUserIdKey() {
  return ['users', '/users/{userId}', 'DELETE'] as const
}

export function useDeleteUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.users>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.users>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsUsersUserIdKey() {
  return ['users', '/users/{userId}', 'OPTIONS'] as const
}

export function useOptionsUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['options']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.users>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.users>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<ReturnType<typeof client.users>['options']>[0] } },
      ) => {
        const { data, error } = await client.users(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchUsersUserIdKey() {
  return ['users', '/users/{userId}', 'PATCH'] as const
}

export function usePatchUsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.users>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.users>['patch']>[0]
        options: Parameters<ReturnType<typeof client.users>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.users>['patch']>[0]
            options: Parameters<ReturnType<typeof client.users>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.users(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkflowsKey(options?: Parameters<typeof client.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows', keyArgs] as const
}

export function useGetWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.workflows.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.workflows.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkflowsKey() {
  return ['workflows', '/workflows', 'POST'] as const
}

export function usePostWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.workflows.post>[0]
      options: Parameters<typeof client.workflows.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.workflows.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.workflows.post>[0]
        options: Parameters<typeof client.workflows.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.workflows.post>[0]
            options: Parameters<typeof client.workflows.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.workflows.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsWorkflowsKey() {
  return ['workflows', '/workflows', 'OPTIONS'] as const
}

export function useOptionsWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.workflows.options>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.workflows.options>>, { error: null }>['data'],
    TError,
    Key,
    { options?: Parameters<typeof client.workflows.options>[0] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWorkflowsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.workflows.options>>, { error: null }>['data'],
      TError,
      Key,
      { options?: Parameters<typeof client.workflows.options>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        { arg }: { arg: { options?: Parameters<typeof client.workflows.options>[0] } },
      ) => {
        const { data, error } = await client.workflows.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkflowsWorkflowIdKey(params: Parameters<typeof client.workflows>[0]) {
  return ['workflows', '/workflows/{workflowId}', params] as const
}

export function useGetWorkflowsWorkflowId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsWorkflowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowsWorkflowId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflows>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsWorkflowIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWorkflowsWorkflowIdKey() {
  return ['workflows', '/workflows/{workflowId}', 'DELETE'] as const
}

export function useDeleteWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWorkflowsWorkflowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.workflows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.workflows>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workflows(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsWorkflowsWorkflowIdKey() {
  return ['workflows', '/workflows/{workflowId}', 'OPTIONS'] as const
}

export function useOptionsWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.workflows>['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWorkflowsWorkflowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.workflows>['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: { arg: { options?: Parameters<ReturnType<typeof client.workflows>['options']>[0] } },
      ) => {
        const { data, error } = await client.workflows(params).options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWorkflowsWorkflowIdKey() {
  return ['workflows', '/workflows/{workflowId}', 'PATCH'] as const
}

export function usePatchWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
        options: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkflowsWorkflowIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
        options: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workflows>['patch']>[0]
            options: Parameters<ReturnType<typeof client.workflows>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.workflows(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkflowsWorkflowIdExecutionsKey(
  params: Parameters<typeof client.workflows>[0],
  options?: Parameters<ReturnType<typeof client.workflows>['executions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['workflows', '/workflows/{workflowId}/executions', params, keyArgs] as const
}

export function useGetWorkflowsWorkflowIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflows>['executions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsWorkflowIdExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows(params).executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowsWorkflowIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.workflows>['executions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsWorkflowIdExecutionsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.workflows(params).executions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostWorkflowsWorkflowIdExecutionsKey() {
  return ['workflows', '/workflows/{workflowId}/executions', 'POST'] as const
}

export function usePostWorkflowsWorkflowIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[0]
        options: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostWorkflowsWorkflowIdExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[0]
        options: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[0]
            options: Parameters<ReturnType<typeof client.workflows>['executions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workflows(params)
          .executions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsWorkflowsWorkflowIdExecutionsKey() {
  return ['workflows', '/workflows/{workflowId}/executions', 'OPTIONS'] as const
}

export function useOptionsWorkflowsWorkflowIdExecutions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['options']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.workflows>['executions']['options']>[0] }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWorkflowsWorkflowIdExecutionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.workflows>['executions']['options']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      { options?: Parameters<ReturnType<typeof client.workflows>['executions']['options']>[0] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<ReturnType<typeof client.workflows>['executions']['options']>[0]
          }
        },
      ) => {
        const { data, error } = await client.workflows(params).executions.options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWorkflowsWorkflowIdExecutionsExecutionIdKey(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
) {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', params, params2] as const
}

export function useGetWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsWorkflowIdExecutionsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workflows(params)
          .executions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetWorkflowsWorkflowIdExecutionsExecutionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client
          .workflows(params)
          .executions(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteWorkflowsWorkflowIdExecutionsExecutionIdKey() {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', 'DELETE'] as const
}

export function useDeleteWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteWorkflowsWorkflowIdExecutionsExecutionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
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
              ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workflows>['executions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workflows(params)
          .executions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getOptionsWorkflowsWorkflowIdExecutionsExecutionIdKey() {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', 'OPTIONS'] as const
}

export function useOptionsWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['options']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['options']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['options']
        >[0]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getOptionsWorkflowsWorkflowIdExecutionsExecutionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['options']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        options?: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['options']
        >[0]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            options?: Parameters<
              ReturnType<ReturnType<typeof client.workflows>['executions']>['options']
            >[0]
          }
        },
      ) => {
        const { data, error } = await client
          .workflows(params)
          .executions(params2)
          .options(arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchWorkflowsWorkflowIdExecutionsExecutionIdKey() {
  return ['workflows', '/workflows/{workflowId}/executions/{executionId}', 'PATCH'] as const
}

export function usePatchWorkflowsWorkflowIdExecutionsExecutionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.workflows>[0],
  params2: Parameters<ReturnType<typeof client.workflows>['executions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchWorkflowsWorkflowIdExecutionsExecutionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']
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
              ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.workflows>['executions']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client
          .workflows(params)
          .executions(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
