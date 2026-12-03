import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectCrmExtensionsVideoconferencing202609SettingsAppId<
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
  params: () => Parameters<
    (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
  >[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrmExtensionsVideoconferencing202609SettingsAppIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPutCrmExtensionsVideoconferencing202609SettingsAppId<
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
  params: () => Parameters<
    (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutCrmExtensionsVideoconferencing202609SettingsAppIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDeleteCrmExtensionsVideoconferencing202609SettingsAppId<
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
  params: () => Parameters<
    (typeof client.crm.extensions.videoconferencing)['2026-09']['settings']
  >[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteCrmExtensionsVideoconferencing202609SettingsAppIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
