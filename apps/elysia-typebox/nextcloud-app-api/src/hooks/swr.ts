import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getOcsKey() {
  return ['ocs'] as const
}

export function getPostOcsV2PhpAppsAppApiApiV1LogKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/log', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1Log<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1LogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['log']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.log.post(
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

export function getGetOcsV2PhpAppsAppApiApiV1UsersKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/users'] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1Users<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1Users<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UsersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['users']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsAppApiAppsStatusAppIdKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/apps/status/{appId}', 'PUT'] as const
}

export function usePutOcsV2PhpAppsAppApiAppsStatusAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsAppApiAppsStatusAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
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
              ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['apps']['status']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.apps
          .status(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutOcsV2PhpAppsAppApiExAppStatusKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/ex-app/status', 'PUT'] as const
}

export function usePutOcsV2PhpAppsAppApiExAppStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutOcsV2PhpAppsAppApiExAppStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['status']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api['ex-app'].status.put(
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

export function getGetOcsV2PhpAppsAppApiExAppStateKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/ex-app/state'] as const
}

export function useGetOcsV2PhpAppsAppApiExAppState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiExAppStateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api['ex-app'].state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiExAppState<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiExAppStateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['ex-app']['state']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api['ex-app'].state.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/info/nextcloud_url/absolute', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.info.nextcloud_url.absolute.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsolute<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1InfoNextcloudUrlAbsoluteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['info']['nextcloud_url']['absolute']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.info.nextcloud_url.absolute.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppConfigKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/config', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1ExAppConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1[
          'ex-app'
        ].config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsAppApiApiV1ExAppConfigKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/config', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1ExAppConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1ExAppConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1[
          'ex-app'
        ].config.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/config/get-values', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1ExAppConfigGetValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['config']['get-values']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1['ex-app'].config[
          'get-values'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1[
          'ex-app'
        ].preference.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1ExAppPreference<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1ExAppPreferenceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1[
          'ex-app'
        ].preference.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ex-app/preference/get-values', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValues<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1ExAppPreferenceGetValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ex-app']['preference']['get-values']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1['ex-app'].preference[
          'get-values'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1NotificationKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/notification', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1Notification<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1NotificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['notification']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.notification.post(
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

export function getGetOcsV2PhpAppsAppApiApiV1OccCommandKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/occ_command', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1OccCommand<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1OccCommandKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.occ_command.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1OccCommand<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1OccCommandKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.occ_command.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1OccCommandKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/occ_command', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1OccCommand<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1OccCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.occ_command.post(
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

export function getDeleteOcsV2PhpAppsAppApiApiV1OccCommandKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/occ_command', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1OccCommand<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1OccCommandKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['occ_command']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.occ_command.delete(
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

export function getPostOcsV2PhpAppsAppApiApiV1TalkBotKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/talk_bot', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1TalkBot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1TalkBotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.talk_bot.post(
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

export function getDeleteOcsV2PhpAppsAppApiApiV1TalkBotKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/talk_bot', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1TalkBot<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1TalkBotKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_bot']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.talk_bot.delete(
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

export function getPostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/talk_proxy/{appId}/{route}', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRoute<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
  >[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
              >
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1TalkProxyAppIdRouteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
              >
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
          >['post']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']>
          >['post']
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
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
                >
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['talk_proxy']
                >
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1
          .talk_proxy(params)(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui['files-actions-menu'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui['files-actions-menu'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
          'files-actions-menu'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/files-actions-menu', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1UiFilesActionsMenuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['files-actions-menu']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
          'files-actions-menu'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v2/ui/files-actions-menu', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV2UiFilesActionsMenuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v2']['ui']['files-actions-menu']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v2.ui[
          'files-actions-menu'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsAppApiApiV1UiTopMenuKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiTopMenuKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui['top-menu'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiTopMenuKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui['top-menu'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1UiTopMenuKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1UiTopMenuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui['top-menu'].post(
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiTopMenuKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/top-menu', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiTopMenu<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1UiTopMenuKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['top-menu']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
          'top-menu'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsAppApiApiV1UiInitialStateKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1UiInitialState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiInitialStateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui['initial-state'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1UiInitialState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiInitialStateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui['initial-state'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1UiInitialStateKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1UiInitialState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1UiInitialStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
          'initial-state'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsAppApiApiV1UiInitialStateKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/initial-state', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiInitialState<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1UiInitialStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['initial-state']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui[
          'initial-state'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpAppsAppApiApiV1UiScriptKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/script', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1UiScript<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiScriptKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui.script.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1UiScript<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiScriptKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui.script.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1UiScriptKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/script', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1UiScript<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1UiScriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.script.post(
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiScriptKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/script', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiScript<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1UiScriptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['script']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.script.delete(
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

export function getGetOcsV2PhpAppsAppApiApiV1UiStyleKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/style', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1UiStyle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiStyleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui.style.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1UiStyle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiStyleKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui.style.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1UiStyleKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/style', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1UiStyle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1UiStyleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.style.post(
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiStyleKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/style', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiStyle<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1UiStyleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['style']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.style.delete(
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

export function getGetOcsV2PhpAppsAppApiApiV1UiSettingsKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/settings', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1UiSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1UiSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1UiSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ui.settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1UiSettingsKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/settings', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1UiSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1UiSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.settings.post(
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

export function getDeleteOcsV2PhpAppsAppApiApiV1UiSettingsKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ui/settings', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1UiSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1UiSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ui']['settings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.ui.settings.delete(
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

export function getGetOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', keyArgs] as const
}

export function useGetOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ai_provider.task_processing.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].apps.app_api.api.v1.ai_provider.task_processing.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.app_api.api.v1.ai_provider.task_processing.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/ai_provider/task_processing', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessing<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1AiProviderTaskProcessingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['ai_provider']['task_processing']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].apps.app_api.api.v1.ai_provider.task_processing.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOcsV2PhpAppsAppApiApiV1SetupCheckKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/setup_check', 'POST'] as const
}

export function usePostOcsV2PhpAppsAppApiApiV1SetupCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpAppsAppApiApiV1SetupCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.setup_check.post(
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

export function getDeleteOcsV2PhpAppsAppApiApiV1SetupCheckKey() {
  return ['ocs', '/ocs/v2.php/apps/app_api/api/v1/setup_check', 'DELETE'] as const
}

export function useDeleteOcsV2PhpAppsAppApiApiV1SetupCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteOcsV2PhpAppsAppApiApiV1SetupCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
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
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['apps']['app_api']['api']['v1']['setup_check']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].apps.app_api.api.v1.setup_check.delete(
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
