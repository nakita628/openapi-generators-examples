import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getCrmExtensionsVideoconferencing202609SettingsAppIdQueryKey(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
) {
  return ['crm', '/crm/extensions/videoconferencing/2026-09/settings/{appId}', params] as const
}

export function getCrmExtensionsVideoconferencing202609SettingsAppIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: Parameters<
    ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrmExtensionsVideoconferencing202609SettingsAppIdQueryKey>
  >({
    queryKey: getCrmExtensionsVideoconferencing202609SettingsAppIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crm.extensions.videoconferencing['2026-09']
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCrmExtensionsVideoconferencing202609SettingsAppId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmExtensionsVideoconferencing202609SettingsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCrmExtensionsVideoconferencing202609SettingsAppIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCrmExtensionsVideoconferencing202609SettingsAppId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCrmExtensionsVideoconferencing202609SettingsAppIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCrmExtensionsVideoconferencing202609SettingsAppIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutCrmExtensionsVideoconferencing202609SettingsAppIdMutationKey() {
  return ['crm', '/crm/extensions/videoconferencing/2026-09/settings/{appId}', 'PUT'] as const
}

export function getPutCrmExtensionsVideoconferencing202609SettingsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutCrmExtensionsVideoconferencing202609SettingsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.videoconferencing['2026-09']
        .settings(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutCrmExtensionsVideoconferencing202609SettingsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutCrmExtensionsVideoconferencing202609SettingsAppIdMutationOptions<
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

export function getDeleteCrmExtensionsVideoconferencing202609SettingsAppIdMutationKey() {
  return ['crm', '/crm/extensions/videoconferencing/2026-09/settings/{appId}', 'DELETE'] as const
}

export function getDeleteCrmExtensionsVideoconferencing202609SettingsAppIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCrmExtensionsVideoconferencing202609SettingsAppIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crm.extensions.videoconferencing['2026-09']
        .settings(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCrmExtensionsVideoconferencing202609SettingsAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.crm.extensions.videoconferencing)['2026-09']['settings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteCrmExtensionsVideoconferencing202609SettingsAppIdMutationOptions<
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
