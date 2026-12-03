import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getAssetTypesKey() {
  return ['AssetTypes'] as const
}

export function getAssetsKey() {
  return ['Assets'] as const
}

export function getSettingsKey() {
  return ['Settings'] as const
}

export function getAssetsQueryKey(options: Parameters<typeof client.Assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Assets', '/Assets', keyArgs] as const
}

export function getAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Assets.get>>['error'], null>,
>(options: Parameters<typeof client.Assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsQueryKey>
  >({
    queryKey: getAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Assets.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssets<
  TData = Extract<Awaited<ReturnType<typeof client.Assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Assets.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Assets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.Assets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getAssetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAssetsMutationKey() {
  return ['Assets', '/Assets', 'POST'] as const
}

export function getPostAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Assets.post>[0]
      options?: Parameters<typeof client.Assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.Assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.Assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.Assets.post>[0]
            options?: Parameters<typeof client.Assets.post>[1]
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
    const mutationDefaults = getPostAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getAssetsIdQueryKey(params: Parameters<typeof client.Assets>[0]) {
  return ['Assets', '/Assets/{id}', params] as const
}

export function getAssetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Assets>[0],
  options?: Parameters<ReturnType<typeof client.Assets>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Assets>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetsIdQueryKey>
  >({
    queryKey: getAssetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.Assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.Assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getAssetsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getAssetTypesQueryKey() {
  return ['AssetTypes', '/AssetTypes'] as const
}

export function getAssetTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.AssetTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.AssetTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.AssetTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.AssetTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAssetTypesQueryKey>
  >({
    queryKey: getAssetTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.AssetTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createAssetTypes<
  TData = Extract<Awaited<ReturnType<typeof client.AssetTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.AssetTypes.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.AssetTypes.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getAssetTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.AssetTypes.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getAssetTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostAssetTypesMutationKey() {
  return ['AssetTypes', '/AssetTypes', 'POST'] as const
}

export function getPostAssetTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.AssetTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.AssetTypes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.AssetTypes.post>[0]
      options?: Parameters<typeof client.AssetTypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAssetTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.AssetTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAssetTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.AssetTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.AssetTypes.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.AssetTypes.post>[0]
            options?: Parameters<typeof client.AssetTypes.post>[1]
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
    const mutationDefaults = getPostAssetTypesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSettingsQueryKey() {
  return ['Settings', '/Settings'] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(options?: Parameters<typeof client.Settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSettings<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
