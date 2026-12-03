import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getWebcronKey() {
  return ['webcron'] as const
}

export function getPostApiV1LoginKey() {
  return ['api', '/api/v1/login', 'POST'] as const
}

export function usePostApiV1Login<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.login.post>[0]
      options: Parameters<typeof client.api.v1.login.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LoginKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.login.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.login.post>[0]
        options: Parameters<typeof client.api.v1.login.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.login.post>[0]
            options: Parameters<typeof client.api.v1.login.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.login.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ActivitiesKey(
  options: Parameters<typeof client.api.v1.activities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/activities', keyArgs] as const
}

export function useGetApiV1Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Activities<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.activities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.activities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ActivitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.activities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ActivitiesDownloadEntityActivityIdKey(
  params: Parameters<typeof client.api.v1.activities.download_entity>[0],
  options: Parameters<ReturnType<typeof client.api.v1.activities.download_entity>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/activities/download_entity/{activity_id}', params, keyArgs] as const
}

export function useGetApiV1ActivitiesDownloadEntityActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.activities.download_entity>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.activities.download_entity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ActivitiesDownloadEntityActivityIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.activities
          .download_entity(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ActivitiesDownloadEntityActivityId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.activities.download_entity>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.activities.download_entity>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ActivitiesDownloadEntityActivityIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.activities.download_entity>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.activities
          .download_entity(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ActivitiesEntityKey() {
  return ['api', '/api/v1/activities/entity', 'POST'] as const
}

export function usePostApiV1ActivitiesEntity<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.entity.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.activities.entity.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.activities.entity.post>[0]
      options: Parameters<typeof client.api.v1.activities.entity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ActivitiesEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.activities.entity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.activities.entity.post>[0]
        options: Parameters<typeof client.api.v1.activities.entity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.activities.entity.post>[0]
            options: Parameters<typeof client.api.v1.activities.entity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.activities.entity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ActivitiesNotesKey() {
  return ['api', '/api/v1/activities/notes', 'POST'] as const
}

export function usePostApiV1ActivitiesNotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.activities.notes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.activities.notes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.activities.notes.post>[0]
      options: Parameters<typeof client.api.v1.activities.notes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ActivitiesNotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.activities.notes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.activities.notes.post>[0]
        options: Parameters<typeof client.api.v1.activities.notes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.activities.notes.post>[0]
            options: Parameters<typeof client.api.v1.activities.notes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.activities.notes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PasskeysLoginOptionsKey() {
  return ['api', '/api/v1/passkeys/login/options', 'POST'] as const
}

export function usePostApiV1PasskeysLoginOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.passkeys.login.options.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.passkeys.login.options.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.passkeys.login.options.post>[0]
      options?: Parameters<typeof client.api.v1.passkeys.login.options.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PasskeysLoginOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.passkeys.login.options.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.passkeys.login.options.post>[0]
        options?: Parameters<typeof client.api.v1.passkeys.login.options.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.passkeys.login.options.post>[0]
            options?: Parameters<typeof client.api.v1.passkeys.login.options.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.passkeys.login.options.post(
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

export function getGetApiV1SettingsPasskeysKey() {
  return ['api', '/api/v1/settings/passkeys'] as const
}

export function useGetApiV1SettingsPasskeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.settings.passkeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SettingsPasskeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.settings.passkeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SettingsPasskeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.settings.passkeys.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SettingsPasskeysKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.settings.passkeys.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.settings.passkeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SettingsPasskeysKey() {
  return ['api', '/api/v1/settings/passkeys', 'POST'] as const
}

export function usePostApiV1SettingsPasskeys<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.settings.passkeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.settings.passkeys.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.settings.passkeys.post>[0]
      options: Parameters<typeof client.api.v1.settings.passkeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SettingsPasskeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.settings.passkeys.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.settings.passkeys.post>[0]
        options: Parameters<typeof client.api.v1.settings.passkeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.settings.passkeys.post>[0]
            options: Parameters<typeof client.api.v1.settings.passkeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.settings.passkeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SettingsPasskeysOptionsKey() {
  return ['api', '/api/v1/settings/passkeys/options', 'POST'] as const
}

export function usePostApiV1SettingsPasskeysOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.settings.passkeys.options.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.settings.passkeys.options.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.settings.passkeys.options.post>[0]
      options: Parameters<typeof client.api.v1.settings.passkeys.options.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SettingsPasskeysOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.settings.passkeys.options.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.settings.passkeys.options.post>[0]
        options: Parameters<typeof client.api.v1.settings.passkeys.options.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.settings.passkeys.options.post>[0]
            options: Parameters<typeof client.api.v1.settings.passkeys.options.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.settings.passkeys.options.post(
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

export function getDeleteApiV1SettingsPasskeysPasskeyKey() {
  return ['api', '/api/v1/settings/passkeys/{passkey}', 'DELETE'] as const
}

export function useDeleteApiV1SettingsPasskeysPasskey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.settings.passkeys>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SettingsPasskeysPasskeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.settings.passkeys>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.settings
          .passkeys(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RefreshKey() {
  return ['api', '/api/v1/refresh', 'POST'] as const
}

export function usePostApiV1Refresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.refresh.post>[0]
      options: Parameters<typeof client.api.v1.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.refresh.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.refresh.post>[0]
        options: Parameters<typeof client.api.v1.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.refresh.post>[0]
            options: Parameters<typeof client.api.v1.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1YodleeRefreshKey() {
  return ['api', '/api/v1/yodlee/refresh', 'POST'] as const
}

export function usePostApiV1YodleeRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.yodlee.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.yodlee.refresh.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.yodlee.refresh.post>[0]
      options: Parameters<typeof client.api.v1.yodlee.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1YodleeRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.yodlee.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.yodlee.refresh.post>[0]
        options: Parameters<typeof client.api.v1.yodlee.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.yodlee.refresh.post>[0]
            options: Parameters<typeof client.api.v1.yodlee.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.yodlee.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BankIntegrationsKey(
  options: Parameters<typeof client.api.v1.bank_integrations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations', keyArgs] as const
}

export function useGetApiV1BankIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_integrations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_integrations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_integrations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BankIntegrationsKey() {
  return ['api', '/api/v1/bank_integrations', 'POST'] as const
}

export function usePostApiV1BankIntegrations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_integrations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.bank_integrations.post>[0]
      options: Parameters<typeof client.api.v1.bank_integrations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankIntegrationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_integrations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.bank_integrations.post>[0]
        options: Parameters<typeof client.api.v1.bank_integrations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.bank_integrations.post>[0]
            options: Parameters<typeof client.api.v1.bank_integrations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_integrations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BankIntegrationsIdKey(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations/{id}', params, keyArgs] as const
}

export function useGetApiV1BankIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_integrations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1BankIntegrationsIdKey() {
  return ['api', '/api/v1/bank_integrations/{id}', 'PUT'] as const
}

export function usePutApiV1BankIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1BankIntegrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .bank_integrations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1BankIntegrationsIdKey() {
  return ['api', '/api/v1/bank_integrations/{id}', 'DELETE'] as const
}

export function useDeleteApiV1BankIntegrationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1BankIntegrationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .bank_integrations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BankIntegrationsIdEditKey(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1BankIntegrationsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_integrations(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankIntegrationsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_integrations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_integrations(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BankIntegrationsCreateKey(
  options: Parameters<typeof client.api.v1.bank_integrations.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_integrations/create', keyArgs] as const
}

export function useGetApiV1BankIntegrationsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_integrations.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_integrations.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankIntegrationsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_integrations.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankIntegrationsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_integrations.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_integrations.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BankIntegrationsBulkKey() {
  return ['api', '/api/v1/bank_integrations/bulk', 'POST'] as const
}

export function usePostApiV1BankIntegrationsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[0]
      options: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankIntegrationsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_integrations.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[0]
        options: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[0]
            options: Parameters<typeof client.api.v1.bank_integrations.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_integrations.bulk.post(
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

export function getPostApiV1BankIntegrationsRefreshAccountsKey() {
  return ['api', '/api/v1/bank_integrations/refresh_accounts', 'POST'] as const
}

export function usePostApiV1BankIntegrationsRefreshAccounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_integrations.refresh_accounts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_integrations.refresh_accounts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[0]
      options: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankIntegrationsRefreshAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_integrations.refresh_accounts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[0]
        options: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[0]
            options: Parameters<typeof client.api.v1.bank_integrations.refresh_accounts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_integrations.refresh_accounts.post(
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

export function getPostApiV1BankIntegrationsRemoveAccountAccIdKey() {
  return ['api', '/api/v1/bank_integrations/remove_account/{acc_id}', 'POST'] as const
}

export function usePostApiV1BankIntegrationsRemoveAccountAccId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations.remove_account>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankIntegrationsRemoveAccountAccIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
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
              ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.bank_integrations.remove_account>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_integrations
          .remove_account(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1BankIntegrationsGetTransactionsAccIdKey() {
  return ['api', '/api/v1/bank_integrations/get_transactions/{acc_id}', 'POST'] as const
}

export function usePostApiV1BankIntegrationsGetTransactionsAccId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_integrations.get_transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankIntegrationsGetTransactionsAccIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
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
              ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.bank_integrations.get_transactions>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_integrations
          .get_transactions(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BankTransactionsKey(
  options: Parameters<typeof client.api.v1.bank_transactions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions', keyArgs] as const
}

export function useGetApiV1BankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transactions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transactions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transactions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BankTransactionsKey() {
  return ['api', '/api/v1/bank_transactions', 'POST'] as const
}

export function usePostApiV1BankTransactions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.bank_transactions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.bank_transactions.post>[0]
      options: Parameters<typeof client.api.v1.bank_transactions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankTransactionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transactions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.bank_transactions.post>[0]
        options: Parameters<typeof client.api.v1.bank_transactions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.bank_transactions.post>[0]
            options: Parameters<typeof client.api.v1.bank_transactions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_transactions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BankTransactionsIdKey(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions/{id}', params, keyArgs] as const
}

export function useGetApiV1BankTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transactions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1BankTransactionsIdKey() {
  return ['api', '/api/v1/bank_transactions/{id}', 'PUT'] as const
}

export function usePutApiV1BankTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1BankTransactionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .bank_transactions(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1BankTransactionsIdKey() {
  return ['api', '/api/v1/bank_transactions/{id}', 'DELETE'] as const
}

export function useDeleteApiV1BankTransactionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1BankTransactionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .bank_transactions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BankTransactionsIdEditKey(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1BankTransactionsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_transactions(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactionsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transactions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transactions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_transactions(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BankTransactionsCreateKey(
  options: Parameters<typeof client.api.v1.bank_transactions.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transactions/create', keyArgs] as const
}

export function useGetApiV1BankTransactionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transactions.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transactions.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transactions.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transactions.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transactions.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BankTransactionsBulkKey() {
  return ['api', '/api/v1/bank_transactions/bulk', 'POST'] as const
}

export function usePostApiV1BankTransactionsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[0]
      options: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankTransactionsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transactions.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[0]
        options: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[0]
            options: Parameters<typeof client.api.v1.bank_transactions.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_transactions.bulk.post(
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

export function getPostApiV1BankTransactionsMatchKey() {
  return ['api', '/api/v1/bank_transactions/match', 'POST'] as const
}

export function usePostApiV1BankTransactionsMatch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transactions.match.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transactions.match.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.bank_transactions.match.post>[0]
      options: Parameters<typeof client.api.v1.bank_transactions.match.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankTransactionsMatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transactions.match.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.bank_transactions.match.post>[0]
        options: Parameters<typeof client.api.v1.bank_transactions.match.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.bank_transactions.match.post>[0]
            options: Parameters<typeof client.api.v1.bank_transactions.match.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_transactions.match.post(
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

export function getGetApiV1BankTransactionRulesKey(
  options: Parameters<typeof client.api.v1.bank_transaction_rules.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules', keyArgs] as const
}

export function useGetApiV1BankTransactionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transaction_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transaction_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transaction_rules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transaction_rules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BankTransactionRulesKey() {
  return ['api', '/api/v1/bank_transaction_rules', 'POST'] as const
}

export function usePostApiV1BankTransactionRules<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.bank_transaction_rules.post>[0]
      options: Parameters<typeof client.api.v1.bank_transaction_rules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankTransactionRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.bank_transaction_rules.post>[0]
        options: Parameters<typeof client.api.v1.bank_transaction_rules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.bank_transaction_rules.post>[0]
            options: Parameters<typeof client.api.v1.bank_transaction_rules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_transaction_rules.post(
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

export function getGetApiV1BankTransactionRulesIdKey(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules/{id}', params, keyArgs] as const
}

export function useGetApiV1BankTransactionRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactionRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1BankTransactionRulesIdKey() {
  return ['api', '/api/v1/bank_transaction_rules/{id}', 'PUT'] as const
}

export function usePutApiV1BankTransactionRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1BankTransactionRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1BankTransactionRulesIdKey() {
  return ['api', '/api/v1/bank_transaction_rules/{id}', 'DELETE'] as const
}

export function useDeleteApiV1BankTransactionRulesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1BankTransactionRulesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.bank_transaction_rules>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1BankTransactionRulesIdEditKey(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1BankTransactionRulesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactionRulesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bank_transaction_rules>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.bank_transaction_rules>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .bank_transaction_rules(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1BankTransactionRulesCreateKey(
  options: Parameters<typeof client.api.v1.bank_transaction_rules.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bank_transaction_rules/create', keyArgs] as const
}

export function useGetApiV1BankTransactionRulesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transaction_rules.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transaction_rules.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1BankTransactionRulesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.bank_transaction_rules.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1BankTransactionRulesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.bank_transaction_rules.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1BankTransactionRulesBulkKey() {
  return ['api', '/api/v1/bank_transaction_rules/bulk', 'POST'] as const
}

export function usePostApiV1BankTransactionRulesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[0]
      options: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1BankTransactionRulesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.bank_transaction_rules.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[0]
        options: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[0]
            options: Parameters<typeof client.api.v1.bank_transaction_rules.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.bank_transaction_rules.bulk.post(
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

export function getPostApiV1ChartsTotalsKey() {
  return ['api', '/api/v1/charts/totals', 'POST'] as const
}

export function usePostApiV1ChartsTotals<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.totals.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.charts.totals.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.totals.post>[0]
      options: Parameters<typeof client.api.v1.charts.totals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsTotalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.totals.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.totals.post>[0]
        options: Parameters<typeof client.api.v1.charts.totals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.totals.post>[0]
            options: Parameters<typeof client.api.v1.charts.totals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.totals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartsTotalsV2Key() {
  return ['api', '/api/v1/charts/totals_v2', 'POST'] as const
}

export function usePostApiV1ChartsTotalsV2<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.charts.totals_v2.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.totals_v2.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.totals_v2.post>[0]
      options: Parameters<typeof client.api.v1.charts.totals_v2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsTotalsV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.totals_v2.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.totals_v2.post>[0]
        options: Parameters<typeof client.api.v1.charts.totals_v2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.totals_v2.post>[0]
            options: Parameters<typeof client.api.v1.charts.totals_v2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.totals_v2.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartsChartSummaryV2Key() {
  return ['api', '/api/v1/charts/chart_summary_v2', 'POST'] as const
}

export function usePostApiV1ChartsChartSummaryV2<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.chart_summary_v2.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.chart_summary_v2.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[0]
      options: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsChartSummaryV2Key()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.chart_summary_v2.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[0]
        options: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[0]
            options: Parameters<typeof client.api.v1.charts.chart_summary_v2.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.chart_summary_v2.post(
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

export function getPostApiV1ChartsCalculatedFieldsKey() {
  return ['api', '/api/v1/charts/calculated_fields', 'POST'] as const
}

export function usePostApiV1ChartsCalculatedFields<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.calculated_fields.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.calculated_fields.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.calculated_fields.post>[0]
      options: Parameters<typeof client.api.v1.charts.calculated_fields.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsCalculatedFieldsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.calculated_fields.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.calculated_fields.post>[0]
        options: Parameters<typeof client.api.v1.charts.calculated_fields.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.calculated_fields.post>[0]
            options: Parameters<typeof client.api.v1.charts.calculated_fields.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.calculated_fields.post(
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

export function getGetApiV1ClientGatewayTokensKey(
  options: Parameters<typeof client.api.v1.client_gateway_tokens.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens', keyArgs] as const
}

export function useGetApiV1ClientGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.client_gateway_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.client_gateway_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.client_gateway_tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.client_gateway_tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ClientGatewayTokensKey() {
  return ['api', '/api/v1/client_gateway_tokens', 'POST'] as const
}

export function usePostApiV1ClientGatewayTokens<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.client_gateway_tokens.post>[0]
      options: Parameters<typeof client.api.v1.client_gateway_tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientGatewayTokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.client_gateway_tokens.post>[0]
        options: Parameters<typeof client.api.v1.client_gateway_tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.client_gateway_tokens.post>[0]
            options: Parameters<typeof client.api.v1.client_gateway_tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.client_gateway_tokens.post(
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

export function getGetApiV1ClientGatewayTokensIdKey(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens/{id}', params, keyArgs] as const
}

export function useGetApiV1ClientGatewayTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.client_gateway_tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientGatewayTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.client_gateway_tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ClientGatewayTokensIdKey() {
  return ['api', '/api/v1/client_gateway_tokens/{id}', 'PUT'] as const
}

export function usePutApiV1ClientGatewayTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ClientGatewayTokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .client_gateway_tokens(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ClientGatewayTokensIdKey() {
  return ['api', '/api/v1/client_gateway_tokens/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ClientGatewayTokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ClientGatewayTokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .client_gateway_tokens(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ClientGatewayTokensIdEditKey(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1ClientGatewayTokensIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .client_gateway_tokens(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientGatewayTokensIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.client_gateway_tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.client_gateway_tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .client_gateway_tokens(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ClientGatewayTokensCreateKey(
  options: Parameters<typeof client.api.v1.client_gateway_tokens.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/client_gateway_tokens/create', keyArgs] as const
}

export function useGetApiV1ClientGatewayTokensCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.client_gateway_tokens.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.client_gateway_tokens.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientGatewayTokensCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.client_gateway_tokens.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientGatewayTokensCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.client_gateway_tokens.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.client_gateway_tokens.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompaniesKey(
  options: Parameters<typeof client.api.v1.companies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies', keyArgs] as const
}

export function useGetApiV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.companies.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.companies.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.companies.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompaniesKey() {
  return ['api', '/api/v1/companies', 'POST'] as const
}

export function usePostApiV1Companies<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.companies.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.companies.post>[0]
      options: Parameters<typeof client.api.v1.companies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompaniesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.companies.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.companies.post>[0]
        options: Parameters<typeof client.api.v1.companies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.companies.post>[0]
            options: Parameters<typeof client.api.v1.companies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.companies.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompaniesCreateKey(
  options: Parameters<typeof client.api.v1.companies.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/create', keyArgs] as const
}

export function useGetApiV1CompaniesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.companies.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.companies.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.companies.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompaniesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.companies.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.companies.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.companies.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompaniesIdKey(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: Parameters<ReturnType<typeof client.api.v1.companies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/{id}', params, keyArgs] as const
}

export function useGetApiV1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.companies>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CompaniesIdKey() {
  return ['api', '/api/v1/companies/{id}', 'PUT'] as const
}

export function usePutApiV1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.companies(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CompaniesIdKey() {
  return ['api', '/api/v1/companies/{id}', 'DELETE'] as const
}

export function useDeleteApiV1CompaniesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CompaniesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.companies(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompaniesIdEditKey(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: Parameters<ReturnType<typeof client.api.v1.companies>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1CompaniesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.companies>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompaniesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.companies>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompaniesIdUploadKey() {
  return ['api', '/api/v1/companies/{id}/upload', 'POST'] as const
}

export function usePostApiV1CompaniesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompaniesIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .companies(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CompaniesCompanyDefaultKey() {
  return ['api', '/api/v1/companies/{company}/default', 'POST'] as const
}

export function usePostApiV1CompaniesCompanyDefault<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['default']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['default']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompaniesCompanyDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['default']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies>['default']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .companies(params)
          .default.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CompaniesCurrentKey() {
  return ['api', '/api/v1/companies/current', 'POST'] as const
}

export function usePostApiV1CompaniesCurrent<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.companies.current.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.companies.current.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.companies.current.post>[0]
      options: Parameters<typeof client.api.v1.companies.current.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompaniesCurrentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.companies.current.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.companies.current.post>[0]
        options: Parameters<typeof client.api.v1.companies.current.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.companies.current.post>[0]
            options: Parameters<typeof client.api.v1.companies.current.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.companies.current.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompanyGatewaysKey(
  options: Parameters<typeof client.api.v1.company_gateways.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways', keyArgs] as const
}

export function useGetApiV1CompanyGateways<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.company_gateways.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyGateways<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.company_gateways.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_gateways.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompanyGatewaysKey() {
  return ['api', '/api/v1/company_gateways', 'POST'] as const
}

export function usePostApiV1CompanyGateways<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_gateways.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.company_gateways.post>[0]
      options: Parameters<typeof client.api.v1.company_gateways.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyGatewaysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_gateways.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.company_gateways.post>[0]
        options: Parameters<typeof client.api.v1.company_gateways.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.company_gateways.post>[0]
            options: Parameters<typeof client.api.v1.company_gateways.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company_gateways.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompanyGatewaysCreateKey(
  options: Parameters<typeof client.api.v1.company_gateways.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways/create', keyArgs] as const
}

export function useGetApiV1CompanyGatewaysCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.company_gateways.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyGatewaysCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.company_gateways.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_gateways.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CompanyGatewaysIdKey(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways/{id}', params, keyArgs] as const
}

export function useGetApiV1CompanyGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CompanyGatewaysIdKey() {
  return ['api', '/api/v1/company_gateways/{id}', 'PUT'] as const
}

export function usePutApiV1CompanyGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CompanyGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .company_gateways(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CompanyGatewaysIdKey() {
  return ['api', '/api/v1/company_gateways/{id}', 'DELETE'] as const
}

export function useDeleteApiV1CompanyGatewaysId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CompanyGatewaysIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .company_gateways(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompanyGatewaysIdEditKey(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_gateways/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1CompanyGatewaysIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyGatewaysIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyGatewaysIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_gateways(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CompanyGatewaysBulkKey() {
  return ['api', '/api/v1/company_gateways/bulk', 'POST'] as const
}

export function usePostApiV1CompanyGatewaysBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.company_gateways.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.company_gateways.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.company_gateways.bulk.post>[0]
      options: Parameters<typeof client.api.v1.company_gateways.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyGatewaysBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_gateways.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.company_gateways.bulk.post>[0]
        options: Parameters<typeof client.api.v1.company_gateways.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.company_gateways.bulk.post>[0]
            options: Parameters<typeof client.api.v1.company_gateways.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company_gateways.bulk.post(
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

export function getGetApiV1CompanyLedgerKey(
  options: Parameters<typeof client.api.v1.company_ledger.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/company_ledger', keyArgs] as const
}

export function useGetApiV1CompanyLedger<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.company_ledger.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyLedgerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_ledger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompanyLedger<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.company_ledger.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompanyLedgerKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.company_ledger.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.company_ledger.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ConnectedAccountKey() {
  return ['api', '/api/v1/connected_account', 'POST'] as const
}

export function usePostApiV1ConnectedAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.connected_account.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.connected_account.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.connected_account.post>[0]
      options: Parameters<typeof client.api.v1.connected_account.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ConnectedAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.connected_account.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.connected_account.post>[0]
        options: Parameters<typeof client.api.v1.connected_account.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.connected_account.post>[0]
            options: Parameters<typeof client.api.v1.connected_account.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.connected_account.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DesignsKey(options: Parameters<typeof client.api.v1.designs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs', keyArgs] as const
}

export function useGetApiV1Designs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.designs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.designs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Designs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.designs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.designs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DesignsKey() {
  return ['api', '/api/v1/designs', 'POST'] as const
}

export function usePostApiV1Designs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.designs.post>[0]
      options: Parameters<typeof client.api.v1.designs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DesignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.designs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.designs.post>[0]
        options: Parameters<typeof client.api.v1.designs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.designs.post>[0]
            options: Parameters<typeof client.api.v1.designs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.designs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DesignsIdKey(
  params: Parameters<typeof client.api.v1.designs>[0],
  options: Parameters<ReturnType<typeof client.api.v1.designs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs/{id}', params, keyArgs] as const
}

export function useGetApiV1DesignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.designs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.designs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DesignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.designs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.designs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DesignsIdKey() {
  return ['api', '/api/v1/designs/{id}', 'PUT'] as const
}

export function usePutApiV1DesignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.designs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DesignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.designs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.designs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DesignsIdKey() {
  return ['api', '/api/v1/designs/{id}', 'DELETE'] as const
}

export function useDeleteApiV1DesignsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.designs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DesignsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.designs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.designs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DesignsIdEditKey(
  params: Parameters<typeof client.api.v1.designs>[0],
  options: Parameters<ReturnType<typeof client.api.v1.designs>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1DesignsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.designs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.designs>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DesignsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.designs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.designs>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.designs>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DesignsCreateKey(
  options: Parameters<typeof client.api.v1.designs.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/designs/create', keyArgs] as const
}

export function useGetApiV1DesignsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.designs.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.designs.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DesignsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.designs.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DesignsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.designs.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.designs.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DesignsBulkKey() {
  return ['api', '/api/v1/designs/bulk', 'POST'] as const
}

export function usePostApiV1DesignsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.designs.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.designs.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.designs.bulk.post>[0]
      options: Parameters<typeof client.api.v1.designs.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DesignsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.designs.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.designs.bulk.post>[0]
        options: Parameters<typeof client.api.v1.designs.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.designs.bulk.post>[0]
            options: Parameters<typeof client.api.v1.designs.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.designs.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DocumentsKey(
  options: Parameters<typeof client.api.v1.documents.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/documents', keyArgs] as const
}

export function useGetApiV1Documents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.documents.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Documents<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.documents.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.documents.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.documents.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.documents.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1EmailsKey() {
  return ['api', '/api/v1/emails', 'POST'] as const
}

export function usePostApiV1Emails<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.emails.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.emails.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.emails.post>[0]
      options: Parameters<typeof client.api.v1.emails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.emails.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.emails.post>[0]
        options: Parameters<typeof client.api.v1.emails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.emails.post>[0]
            options: Parameters<typeof client.api.v1.emails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.emails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ExpenseCategoriesKey(
  options?: Parameters<typeof client.api.v1.expense_categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expense_categories', keyArgs] as const
}

export function useGetApiV1ExpenseCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.expense_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expense_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExpenseCategories<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.expense_categories.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expense_categories.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expense_categories.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ExpenseCategoriesKey() {
  return ['api', '/api/v1/expense_categories', 'POST'] as const
}

export function usePostApiV1ExpenseCategories<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.expense_categories.post>[0]
      options: Parameters<typeof client.api.v1.expense_categories.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExpenseCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expense_categories.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.expense_categories.post>[0]
        options: Parameters<typeof client.api.v1.expense_categories.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.expense_categories.post>[0]
            options: Parameters<typeof client.api.v1.expense_categories.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.expense_categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ExpenseCategoriesCreateKey() {
  return ['api', '/api/v1/expense_categories/create'] as const
}

export function useGetApiV1ExpenseCategoriesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.expense_categories.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesCreateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expense_categories.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExpenseCategoriesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.expense_categories.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesCreateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expense_categories.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expense_categories.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ExpenseCategoriesIdKey(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
) {
  return ['api', '/api/v1/expense_categories/{id}', params] as const
}

export function useGetApiV1ExpenseCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expense_categories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExpenseCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expense_categories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ExpenseCategoriesIdKey() {
  return ['api', '/api/v1/expense_categories/{id}', 'PUT'] as const
}

export function usePutApiV1ExpenseCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ExpenseCategoriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .expense_categories(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ExpenseCategoriesIdKey() {
  return ['api', '/api/v1/expense_categories/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ExpenseCategoriesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ExpenseCategoriesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .expense_categories(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ExpenseCategoriesIdEditKey(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
) {
  return ['api', '/api/v1/expense_categories/{id}/edit', params] as const
}

export function useGetApiV1ExpenseCategoriesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .expense_categories(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExpenseCategoriesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expense_categories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpenseCategoriesIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expense_categories>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .expense_categories(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ExpenseCategoriesBulkKey() {
  return ['api', '/api/v1/expense_categories/bulk', 'POST'] as const
}

export function usePostApiV1ExpenseCategoriesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.expense_categories.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.expense_categories.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.expense_categories.bulk.post>[0]
      options: Parameters<typeof client.api.v1.expense_categories.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExpenseCategoriesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expense_categories.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.expense_categories.bulk.post>[0]
        options: Parameters<typeof client.api.v1.expense_categories.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.expense_categories.bulk.post>[0]
            options: Parameters<typeof client.api.v1.expense_categories.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.expense_categories.bulk.post(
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

export function getGetApiV1ExpensesKey(options: Parameters<typeof client.api.v1.expenses.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses', keyArgs] as const
}

export function useGetApiV1Expenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.expenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.expenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Expenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.expenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.expenses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ExpensesKey() {
  return ['api', '/api/v1/expenses', 'POST'] as const
}

export function usePostApiV1Expenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.expenses.post>[0]
      options: Parameters<typeof client.api.v1.expenses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExpensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.expenses.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.expenses.post>[0]
        options: Parameters<typeof client.api.v1.expenses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.expenses.post>[0]
            options: Parameters<typeof client.api.v1.expenses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.expenses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ExpensesIdKey(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options: Parameters<ReturnType<typeof client.api.v1.expenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses/{id}', params, keyArgs] as const
}

export function useGetApiV1ExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ExpensesIdKey() {
  return ['api', '/api/v1/expenses/{id}', 'PUT'] as const
}

export function usePutApiV1ExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ExpensesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expenses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.expenses(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ExpensesIdKey() {
  return ['api', '/api/v1/expenses/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ExpensesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expenses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.expenses(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ExpensesIdEditKey(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options: Parameters<ReturnType<typeof client.api.v1.expenses>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1ExpensesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expenses>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExpensesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.expenses>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ExpensesCreateKey(
  options: Parameters<typeof client.api.v1.expenses.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/expenses/create', keyArgs] as const
}

export function useGetApiV1ExpensesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.expenses.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ExpensesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.expenses.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ExpensesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expenses.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.expenses.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ExpensesBulkKey() {
  return ['api', '/api/v1/expenses/bulk', 'POST'] as const
}

export function usePostApiV1ExpensesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.expenses.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.expenses.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.expenses.bulk.post>[0]
      options: Parameters<typeof client.api.v1.expenses.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExpensesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.expenses.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.expenses.bulk.post>[0]
        options: Parameters<typeof client.api.v1.expenses.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.expenses.bulk.post>[0]
            options: Parameters<typeof client.api.v1.expenses.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.expenses.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ExpensesIdUploadKey() {
  return ['api', '/api/v1/expenses/{id}/upload', 'POST'] as const
}

export function usePostApiV1ExpensesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.expenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExpensesIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.expenses>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.expenses>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .expenses(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ExportKey() {
  return ['api', '/api/v1/export', 'POST'] as const
}

export function usePostApiV1Export<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.export.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.export.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.export.post>[0]
      options: Parameters<typeof client.api.v1.export.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.export.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.export.post>[0]
        options: Parameters<typeof client.api.v1.export.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.export.post>[0]
            options: Parameters<typeof client.api.v1.export.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1GroupSettingsKey(
  options: Parameters<typeof client.api.v1.group_settings.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings', keyArgs] as const
}

export function useGetApiV1GroupSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.group_settings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.group_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.group_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.group_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GroupSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.group_settings.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.group_settings.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.group_settings.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.group_settings.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1GroupSettingsKey() {
  return ['api', '/api/v1/group_settings', 'POST'] as const
}

export function usePostApiV1GroupSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.group_settings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.group_settings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.group_settings.post>[0]
      options: Parameters<typeof client.api.v1.group_settings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GroupSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.group_settings.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.group_settings.post>[0]
        options: Parameters<typeof client.api.v1.group_settings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.group_settings.post>[0]
            options: Parameters<typeof client.api.v1.group_settings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.group_settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1GroupSettingsCreateKey(
  options: Parameters<typeof client.api.v1.group_settings.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings/create', keyArgs] as const
}

export function useGetApiV1GroupSettingsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.group_settings.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GroupSettingsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.group_settings.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.group_settings.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1GroupSettingsIdKey(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options: Parameters<ReturnType<typeof client.api.v1.group_settings>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings/{id}', params, keyArgs] as const
}

export function useGetApiV1GroupSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.group_settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GroupSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.group_settings>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1GroupSettingsIdKey() {
  return ['api', '/api/v1/group_settings/{id}', 'PUT'] as const
}

export function usePutApiV1GroupSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1GroupSettingsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.group_settings>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .group_settings(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1GroupSettingsIdKey() {
  return ['api', '/api/v1/group_settings/{id}', 'DELETE'] as const
}

export function useDeleteApiV1GroupSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1GroupSettingsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.group_settings>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .group_settings(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1GroupSettingsIdEditKey(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options: Parameters<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/group_settings/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1GroupSettingsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1GroupSettingsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1GroupSettingsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.group_settings(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1GroupSettingsBulkKey() {
  return ['api', '/api/v1/group_settings/bulk', 'POST'] as const
}

export function usePostApiV1GroupSettingsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.group_settings.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.group_settings.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.group_settings.bulk.post>[0]
      options: Parameters<typeof client.api.v1.group_settings.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GroupSettingsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.group_settings.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.group_settings.bulk.post>[0]
        options: Parameters<typeof client.api.v1.group_settings.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.group_settings.bulk.post>[0]
            options: Parameters<typeof client.api.v1.group_settings.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.group_settings.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1GroupSettingsIdUploadKey() {
  return ['api', '/api/v1/group_settings/{id}/upload', 'POST'] as const
}

export function usePostApiV1GroupSettingsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.group_settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1GroupSettingsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.group_settings>['upload']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.group_settings>['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .group_settings(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PreimportKey() {
  return ['api', '/api/v1/preimport', 'POST'] as const
}

export function usePostApiV1Preimport<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preimport.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.preimport.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.preimport.post>[0]
      options: Parameters<typeof client.api.v1.preimport.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PreimportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.preimport.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.preimport.post>[0]
        options: Parameters<typeof client.api.v1.preimport.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.preimport.post>[0]
            options: Parameters<typeof client.api.v1.preimport.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.preimport.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ImportKey() {
  return ['api', '/api/v1/import', 'POST'] as const
}

export function usePostApiV1Import<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.import.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.import.post>[0]
      options: Parameters<typeof client.api.v1.import.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.import.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.import.post>[0]
        options: Parameters<typeof client.api.v1.import.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.import.post>[0]
            options: Parameters<typeof client.api.v1.import.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ImportJsonKey() {
  return ['api', '/api/v1/import_json', 'POST'] as const
}

export function usePostApiV1ImportJson<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.import_json.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.import_json.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.import_json.post>[0]
      options: Parameters<typeof client.api.v1.import_json.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ImportJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.import_json.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.import_json.post>[0]
        options: Parameters<typeof client.api.v1.import_json.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.import_json.post>[0]
            options: Parameters<typeof client.api.v1.import_json.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.import_json.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ConfirmPurchaseKey() {
  return ['api', '/api/v1/confirm_purchase', 'POST'] as const
}

export function usePostApiV1ConfirmPurchase<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.confirm_purchase.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.confirm_purchase.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.confirm_purchase.post>[0]
      options: Parameters<typeof client.api.v1.confirm_purchase.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ConfirmPurchaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.confirm_purchase.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.confirm_purchase.post>[0]
        options: Parameters<typeof client.api.v1.confirm_purchase.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.confirm_purchase.post>[0]
            options: Parameters<typeof client.api.v1.confirm_purchase.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.confirm_purchase.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ProcessWebhookKey() {
  return ['api', '/api/v1/process_webhook', 'POST'] as const
}

export function usePostApiV1ProcessWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.process_webhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.process_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.process_webhook.post>[0]
      options: Parameters<typeof client.api.v1.process_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProcessWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.process_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.process_webhook.post>[0]
        options: Parameters<typeof client.api.v1.process_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.process_webhook.post>[0]
            options: Parameters<typeof client.api.v1.process_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.process_webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClaimLicenseKey() {
  return ['api', '/api/v1/claim_license', 'POST'] as const
}

export function usePostApiV1ClaimLicense<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.claim_license.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.claim_license.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.claim_license.post>[0]
      options: Parameters<typeof client.api.v1.claim_license.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClaimLicenseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.claim_license.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.claim_license.post>[0]
        options: Parameters<typeof client.api.v1.claim_license.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.claim_license.post>[0]
            options: Parameters<typeof client.api.v1.claim_license.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.claim_license.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LogoutKey() {
  return ['api', '/api/v1/logout', 'POST'] as const
}

export function usePostApiV1Logout<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.logout.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.logout.post>[0]
      options: Parameters<typeof client.api.v1.logout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LogoutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.logout.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.logout.post>[0]
        options: Parameters<typeof client.api.v1.logout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.logout.post>[0]
            options: Parameters<typeof client.api.v1.logout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.logout.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CompaniesPurgeCompanyKey() {
  return ['api', '/api/v1/companies/purge/{company}', 'POST'] as const
}

export function usePostApiV1CompaniesPurgeCompany<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies.purge>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompaniesPurgeCompanyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.companies.purge>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.companies
          .purge(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CompaniesPurgeSaveSettingsCompanyKey() {
  return ['api', '/api/v1/companies/purge_save_settings/{company}', 'POST'] as const
}

export function usePostApiV1CompaniesPurgeSaveSettingsCompany<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies.purge_save_settings>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompaniesPurgeSaveSettingsCompanyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']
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
              ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.companies.purge_save_settings>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.companies
          .purge_save_settings(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1OneTimeTokenKey() {
  return ['api', '/api/v1/one_time_token', 'POST'] as const
}

export function usePostApiV1OneTimeToken<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.one_time_token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.one_time_token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.one_time_token.post>[0]
      options: Parameters<typeof client.api.v1.one_time_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1OneTimeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.one_time_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.one_time_token.post>[0]
        options: Parameters<typeof client.api.v1.one_time_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.one_time_token.post>[0]
            options: Parameters<typeof client.api.v1.one_time_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.one_time_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PaymentTermsKey(
  options: Parameters<typeof client.api.v1.payment_terms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms', keyArgs] as const
}

export function useGetApiV1PaymentTerms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payment_terms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PaymentTerms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payment_terms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.payment_terms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PaymentTermsKey() {
  return ['api', '/api/v1/payment_terms', 'POST'] as const
}

export function usePostApiV1PaymentTerms<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payment_terms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payment_terms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.payment_terms.post>[0]
      options: Parameters<typeof client.api.v1.payment_terms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PaymentTermsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payment_terms.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.payment_terms.post>[0]
        options: Parameters<typeof client.api.v1.payment_terms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.payment_terms.post>[0]
            options: Parameters<typeof client.api.v1.payment_terms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payment_terms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PaymentTermsCreateKey(
  options: Parameters<typeof client.api.v1.payment_terms.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms/create', keyArgs] as const
}

export function useGetApiV1PaymentTermsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payment_terms.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PaymentTermsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payment_terms.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payment_terms.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PaymentTermsIdKey(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms/{id}', params, keyArgs] as const
}

export function useGetApiV1PaymentTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PaymentTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PaymentTermsIdKey() {
  return ['api', '/api/v1/payment_terms/{id}', 'PUT'] as const
}

export function usePutApiV1PaymentTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PaymentTermsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payment_terms(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PaymentTermsIdKey() {
  return ['api', '/api/v1/payment_terms/{id}', 'DELETE'] as const
}

export function useDeleteApiV1PaymentTermsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PaymentTermsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .payment_terms(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PaymentTermsIdEditKey(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payment_terms/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1PaymentTermsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PaymentTermsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payment_terms>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentTermsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payment_terms>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payment_terms(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PaymentTermsBulkKey() {
  return ['api', '/api/v1/payment_terms/bulk', 'POST'] as const
}

export function usePostApiV1PaymentTermsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.payment_terms.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.payment_terms.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.payment_terms.bulk.post>[0]
      options: Parameters<typeof client.api.v1.payment_terms.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PaymentTermsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payment_terms.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.payment_terms.bulk.post>[0]
        options: Parameters<typeof client.api.v1.payment_terms.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.payment_terms.bulk.post>[0]
            options: Parameters<typeof client.api.v1.payment_terms.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payment_terms.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PingKey() {
  return ['api', '/api/v1/ping'] as const
}

export function useGetApiV1Ping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.ping.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PingKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Ping<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.ping.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.ping.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.ping.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1PingKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.ping.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.ping.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1HealthCheckKey() {
  return ['api', '/api/v1/health_check'] as const
}

export function useGetApiV1HealthCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health_check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health_check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.health_check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.health_check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health_check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1HealthCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.health_check.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.health_check.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.health_check.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1HealthCheckKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.health_check.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.health_check.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LastErrorKey() {
  return ['api', '/api/v1/last_error'] as const
}

export function useGetApiV1LastError<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.last_error.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.last_error.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.last_error.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LastErrorKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.last_error.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.last_error.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LastError<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.last_error.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.last_error.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.last_error.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1LastErrorKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.last_error.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.last_error.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PostmarkWebhookKey() {
  return ['api', '/api/v1/postmark_webhook', 'POST'] as const
}

export function usePostApiV1PostmarkWebhook<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.postmark_webhook.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.postmark_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.postmark_webhook.post>[0]
      options: Parameters<typeof client.api.v1.postmark_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PostmarkWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.postmark_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.postmark_webhook.post>[0]
        options: Parameters<typeof client.api.v1.postmark_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.postmark_webhook.post>[0]
            options: Parameters<typeof client.api.v1.postmark_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.postmark_webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PreviewKey() {
  return ['api', '/api/v1/preview', 'POST'] as const
}

export function usePostApiV1Preview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.preview.post>[0]
      options: Parameters<typeof client.api.v1.preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.preview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.preview.post>[0]
        options: Parameters<typeof client.api.v1.preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.preview.post>[0]
            options: Parameters<typeof client.api.v1.preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PreviewPurchaseOrderKey() {
  return ['api', '/api/v1/preview/purchase_order', 'POST'] as const
}

export function usePostApiV1PreviewPurchaseOrder<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.preview.purchase_order.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.preview.purchase_order.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.preview.purchase_order.post>[0]
      options: Parameters<typeof client.api.v1.preview.purchase_order.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PreviewPurchaseOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.preview.purchase_order.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.preview.purchase_order.post>[0]
        options: Parameters<typeof client.api.v1.preview.purchase_order.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.preview.purchase_order.post>[0]
            options: Parameters<typeof client.api.v1.preview.purchase_order.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.preview.purchase_order.post(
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

export function getGetApiV1RecurringExpensesKey(
  options: Parameters<typeof client.api.v1.recurring_expenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses', keyArgs] as const
}

export function useGetApiV1RecurringExpenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_expenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_expenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringExpenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_expenses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_expenses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_expenses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RecurringExpensesKey() {
  return ['api', '/api/v1/recurring_expenses', 'POST'] as const
}

export function usePostApiV1RecurringExpenses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.recurring_expenses.post>[0]
      options: Parameters<typeof client.api.v1.recurring_expenses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringExpensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_expenses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.recurring_expenses.post>[0]
        options: Parameters<typeof client.api.v1.recurring_expenses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.recurring_expenses.post>[0]
            options: Parameters<typeof client.api.v1.recurring_expenses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.recurring_expenses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringExpensesIdKey(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses/{id}', params, keyArgs] as const
}

export function useGetApiV1RecurringExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_expenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_expenses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1RecurringExpensesIdKey() {
  return ['api', '/api/v1/recurring_expenses/{id}', 'PUT'] as const
}

export function usePutApiV1RecurringExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1RecurringExpensesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_expenses(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1RecurringExpensesIdKey() {
  return ['api', '/api/v1/recurring_expenses/{id}', 'DELETE'] as const
}

export function useDeleteApiV1RecurringExpensesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RecurringExpensesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_expenses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringExpensesIdEditKey(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1RecurringExpensesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .recurring_expenses(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringExpensesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .recurring_expenses(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RecurringExpensesCreateKey(
  options: Parameters<typeof client.api.v1.recurring_expenses.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_expenses/create', keyArgs] as const
}

export function useGetApiV1RecurringExpensesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_expenses.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_expenses.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringExpensesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_expenses.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringExpensesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_expenses.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_expenses.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RecurringExpensesBulkKey() {
  return ['api', '/api/v1/recurring_expenses/bulk', 'POST'] as const
}

export function usePostApiV1RecurringExpensesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_expenses.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_expenses.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[0]
      options: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringExpensesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_expenses.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[0]
        options: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[0]
            options: Parameters<typeof client.api.v1.recurring_expenses.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.recurring_expenses.bulk.post(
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

export function getPostApiV1RecurringExpensesIdUploadKey() {
  return ['api', '/api/v1/recurring_expenses/{id}/upload', 'POST'] as const
}

export function usePostApiV1RecurringExpensesIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_expenses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringExpensesIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']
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
              ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.recurring_expenses>['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_expenses(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringQuotesKey(
  options: Parameters<typeof client.api.v1.recurring_quotes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes', keyArgs] as const
}

export function useGetApiV1RecurringQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_quotes.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RecurringQuotesKey() {
  return ['api', '/api/v1/recurring_quotes', 'POST'] as const
}

export function usePostApiV1RecurringQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_quotes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.recurring_quotes.post>[0]
      options: Parameters<typeof client.api.v1.recurring_quotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringQuotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_quotes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.recurring_quotes.post>[0]
        options: Parameters<typeof client.api.v1.recurring_quotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.recurring_quotes.post>[0]
            options: Parameters<typeof client.api.v1.recurring_quotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.recurring_quotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringQuotesCreateKey(
  options: Parameters<typeof client.api.v1.recurring_quotes.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes/create', keyArgs] as const
}

export function useGetApiV1RecurringQuotesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_quotes.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringQuotesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_quotes.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_quotes.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RecurringQuotesIdKey(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes/{id}', params, keyArgs] as const
}

export function useGetApiV1RecurringQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1RecurringQuotesIdKey() {
  return ['api', '/api/v1/recurring_quotes/{id}', 'PUT'] as const
}

export function usePutApiV1RecurringQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1RecurringQuotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_quotes(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1RecurringQuotesIdKey() {
  return ['api', '/api/v1/recurring_quotes/{id}', 'DELETE'] as const
}

export function useDeleteApiV1RecurringQuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RecurringQuotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_quotes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringQuotesIdEditKey(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_quotes/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1RecurringQuotesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringQuotesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringQuotesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_quotes(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RecurringQuotesIdUploadKey() {
  return ['api', '/api/v1/recurring_quotes/{id}/upload', 'POST'] as const
}

export function usePostApiV1RecurringQuotesIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringQuotesIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.recurring_quotes>['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_quotes(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1RecurringQuotesBulkKey() {
  return ['api', '/api/v1/recurring_quotes/bulk', 'POST'] as const
}

export function usePostApiV1RecurringQuotesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_quotes.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_quotes.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[0]
      options: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringQuotesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_quotes.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[0]
        options: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[0]
            options: Parameters<typeof client.api.v1.recurring_quotes.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.recurring_quotes.bulk.post(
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

export function getPostApiV1ReportsContactsKey() {
  return ['api', '/api/v1/reports/contacts', 'POST'] as const
}

export function usePostApiV1ReportsContacts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.contacts.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.contacts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.contacts.post>[0]
      options: Parameters<typeof client.api.v1.reports.contacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.contacts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.contacts.post>[0]
        options: Parameters<typeof client.api.v1.reports.contacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.contacts.post>[0]
            options: Parameters<typeof client.api.v1.reports.contacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.contacts.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsClientsKey() {
  return ['api', '/api/v1/reports/clients', 'POST'] as const
}

export function usePostApiV1ReportsClients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.clients.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.clients.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.clients.post>[0]
      options: Parameters<typeof client.api.v1.reports.clients.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.clients.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.clients.post>[0]
        options: Parameters<typeof client.api.v1.reports.clients.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.clients.post>[0]
            options: Parameters<typeof client.api.v1.reports.clients.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.clients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsCreditsKey() {
  return ['api', '/api/v1/reports/credits', 'POST'] as const
}

export function usePostApiV1ReportsCredits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.credits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.credits.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.credits.post>[0]
      options: Parameters<typeof client.api.v1.reports.credits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsCreditsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.credits.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.credits.post>[0]
        options: Parameters<typeof client.api.v1.reports.credits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.credits.post>[0]
            options: Parameters<typeof client.api.v1.reports.credits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.credits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsDocumentsKey() {
  return ['api', '/api/v1/reports/documents', 'POST'] as const
}

export function usePostApiV1ReportsDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.documents.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.documents.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.documents.post>[0]
      options: Parameters<typeof client.api.v1.reports.documents.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.documents.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.documents.post>[0]
        options: Parameters<typeof client.api.v1.reports.documents.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.documents.post>[0]
            options: Parameters<typeof client.api.v1.reports.documents.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsExpensesKey() {
  return ['api', '/api/v1/reports/expenses', 'POST'] as const
}

export function usePostApiV1ReportsExpenses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.expenses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.expenses.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.expenses.post>[0]
      options: Parameters<typeof client.api.v1.reports.expenses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsExpensesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.expenses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.expenses.post>[0]
        options: Parameters<typeof client.api.v1.reports.expenses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.expenses.post>[0]
            options: Parameters<typeof client.api.v1.reports.expenses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.expenses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsInvoiceItemsKey() {
  return ['api', '/api/v1/reports/invoice_items', 'POST'] as const
}

export function usePostApiV1ReportsInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.invoice_items.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.invoice_items.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.invoice_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.invoice_items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsInvoiceItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.invoice_items.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.invoice_items.post>[0]
        options: Parameters<typeof client.api.v1.reports.invoice_items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.invoice_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.invoice_items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.invoice_items.post(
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

export function getPostApiV1ReportsInvoicesKey() {
  return ['api', '/api/v1/reports/invoices', 'POST'] as const
}

export function usePostApiV1ReportsInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.invoices.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.invoices.post>[0]
      options: Parameters<typeof client.api.v1.reports.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.invoices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.invoices.post>[0]
        options: Parameters<typeof client.api.v1.reports.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.invoices.post>[0]
            options: Parameters<typeof client.api.v1.reports.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsPaymentsKey() {
  return ['api', '/api/v1/reports/payments', 'POST'] as const
}

export function usePostApiV1ReportsPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.payments.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.payments.post>[0]
      options: Parameters<typeof client.api.v1.reports.payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.payments.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.payments.post>[0]
        options: Parameters<typeof client.api.v1.reports.payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.payments.post>[0]
            options: Parameters<typeof client.api.v1.reports.payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsProductsKey() {
  return ['api', '/api/v1/reports/products', 'POST'] as const
}

export function usePostApiV1ReportsProducts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.products.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.products.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.products.post>[0]
      options: Parameters<typeof client.api.v1.reports.products.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.products.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.products.post>[0]
        options: Parameters<typeof client.api.v1.reports.products.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.products.post>[0]
            options: Parameters<typeof client.api.v1.reports.products.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsProductSalesKey() {
  return ['api', '/api/v1/reports/product_sales', 'POST'] as const
}

export function usePostApiV1ReportsProductSales<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.product_sales.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.product_sales.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.product_sales.post>[0]
      options: Parameters<typeof client.api.v1.reports.product_sales.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsProductSalesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.product_sales.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.product_sales.post>[0]
        options: Parameters<typeof client.api.v1.reports.product_sales.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.product_sales.post>[0]
            options: Parameters<typeof client.api.v1.reports.product_sales.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.product_sales.post(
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

export function getPostApiV1ReportsProfitlossKey() {
  return ['api', '/api/v1/reports/profitloss', 'POST'] as const
}

export function usePostApiV1ReportsProfitloss<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.profitloss.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.profitloss.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.profitloss.post>[0]
      options: Parameters<typeof client.api.v1.reports.profitloss.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsProfitlossKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.profitloss.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.profitloss.post>[0]
        options: Parameters<typeof client.api.v1.reports.profitloss.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.profitloss.post>[0]
            options: Parameters<typeof client.api.v1.reports.profitloss.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.profitloss.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsQuoteItemsKey() {
  return ['api', '/api/v1/reports/quote_items', 'POST'] as const
}

export function usePostApiV1ReportsQuoteItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.quote_items.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.quote_items.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.quote_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.quote_items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsQuoteItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.quote_items.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.quote_items.post>[0]
        options: Parameters<typeof client.api.v1.reports.quote_items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.quote_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.quote_items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.quote_items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsQuotesKey() {
  return ['api', '/api/v1/reports/quotes', 'POST'] as const
}

export function usePostApiV1ReportsQuotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.quotes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.reports.quotes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.quotes.post>[0]
      options: Parameters<typeof client.api.v1.reports.quotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsQuotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.quotes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.quotes.post>[0]
        options: Parameters<typeof client.api.v1.reports.quotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.quotes.post>[0]
            options: Parameters<typeof client.api.v1.reports.quotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.quotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsRecurringInvoicesKey() {
  return ['api', '/api/v1/reports/recurring_invoices', 'POST'] as const
}

export function usePostApiV1ReportsRecurringInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoices.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoices.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[0]
      options: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsRecurringInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[0]
        options: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[0]
            options: Parameters<typeof client.api.v1.reports.recurring_invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.recurring_invoices.post(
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

export function getPostApiV1ReportsTasksKey() {
  return ['api', '/api/v1/reports/tasks', 'POST'] as const
}

export function usePostApiV1ReportsTasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.tasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.reports.tasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.tasks.post>[0]
      options: Parameters<typeof client.api.v1.reports.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.tasks.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.tasks.post>[0]
        options: Parameters<typeof client.api.v1.reports.tasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.tasks.post>[0]
            options: Parameters<typeof client.api.v1.reports.tasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsActivitiesKey() {
  return ['api', '/api/v1/reports/activities', 'POST'] as const
}

export function usePostApiV1ReportsActivities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.activities.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.activities.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.activities.post>[0]
      options: Parameters<typeof client.api.v1.reports.activities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsActivitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.activities.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.activities.post>[0]
        options: Parameters<typeof client.api.v1.reports.activities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.activities.post>[0]
            options: Parameters<typeof client.api.v1.reports.activities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.activities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsClientContactsKey() {
  return ['api', '/api/v1/reports/client_contacts', 'POST'] as const
}

export function usePostApiV1ReportsClientContacts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_contacts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_contacts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.client_contacts.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_contacts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsClientContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.client_contacts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.client_contacts.post>[0]
        options: Parameters<typeof client.api.v1.reports.client_contacts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.client_contacts.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_contacts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.client_contacts.post(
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

export function getPostApiV1ReportsArDetailReportKey() {
  return ['api', '/api/v1/reports/ar_detail_report', 'POST'] as const
}

export function usePostApiV1ReportsArDetailReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.ar_detail_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.ar_detail_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsArDetailReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.ar_detail_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[0]
        options: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.ar_detail_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.ar_detail_report.post(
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

export function getPostApiV1ReportsArSummaryReportKey() {
  return ['api', '/api/v1/reports/ar_summary_report', 'POST'] as const
}

export function usePostApiV1ReportsArSummaryReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.ar_summary_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.ar_summary_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsArSummaryReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.ar_summary_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[0]
        options: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.ar_summary_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.ar_summary_report.post(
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

export function getPostApiV1ReportsClientBalanceReportKey() {
  return ['api', '/api/v1/reports/client_balance_report', 'POST'] as const
}

export function usePostApiV1ReportsClientBalanceReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_balance_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_balance_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.client_balance_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_balance_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsClientBalanceReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.client_balance_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.client_balance_report.post>[0]
        options: Parameters<typeof client.api.v1.reports.client_balance_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.client_balance_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_balance_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.client_balance_report.post(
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

export function getPostApiV1ReportsClientSalesReportKey() {
  return ['api', '/api/v1/reports/client_sales_report', 'POST'] as const
}

export function usePostApiV1ReportsClientSalesReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_sales_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_sales_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.client_sales_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_sales_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsClientSalesReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.client_sales_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.client_sales_report.post>[0]
        options: Parameters<typeof client.api.v1.reports.client_sales_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.client_sales_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_sales_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.client_sales_report.post(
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

export function getPostApiV1ReportsTaxSummaryReportKey() {
  return ['api', '/api/v1/reports/tax_summary_report', 'POST'] as const
}

export function usePostApiV1ReportsTaxSummaryReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.tax_summary_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.tax_summary_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsTaxSummaryReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.tax_summary_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[0]
        options: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.tax_summary_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.tax_summary_report.post(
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

export function getPostApiV1ReportsTaxPeriodReportKey() {
  return ['api', '/api/v1/reports/tax_period_report', 'POST'] as const
}

export function usePostApiV1ReportsTaxPeriodReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.tax_period_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.tax_period_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.tax_period_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.tax_period_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsTaxPeriodReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.tax_period_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.tax_period_report.post>[0]
        options: Parameters<typeof client.api.v1.reports.tax_period_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.tax_period_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.tax_period_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.tax_period_report.post(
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

export function getPostApiV1ReportsUserSalesReportKey() {
  return ['api', '/api/v1/reports/user_sales_report', 'POST'] as const
}

export function usePostApiV1ReportsUserSalesReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.user_sales_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.user_sales_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.user_sales_report.post>[0]
      options: Parameters<typeof client.api.v1.reports.user_sales_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsUserSalesReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.user_sales_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.user_sales_report.post>[0]
        options: Parameters<typeof client.api.v1.reports.user_sales_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.user_sales_report.post>[0]
            options: Parameters<typeof client.api.v1.reports.user_sales_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.user_sales_report.post(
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

export function getPostApiV1ReportsProjectsKey() {
  return ['api', '/api/v1/reports/projects', 'POST'] as const
}

export function usePostApiV1ReportsProjects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.projects.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.projects.post>[0]
      options: Parameters<typeof client.api.v1.reports.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.projects.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.projects.post>[0]
        options: Parameters<typeof client.api.v1.reports.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.projects.post>[0]
            options: Parameters<typeof client.api.v1.reports.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsPreviewHashKey() {
  return ['api', '/api/v1/reports/preview/{hash}', 'POST'] as const
}

export function usePostApiV1ReportsPreviewHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.reports.preview>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.reports.preview>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.reports.preview>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsPreviewHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.reports.preview>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.reports.preview>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports
          .preview(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ExportsPreviewHashKey() {
  return ['api', '/api/v1/exports/preview/{hash}', 'POST'] as const
}

export function usePostApiV1ExportsPreviewHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.exports.preview>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.exports.preview>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.exports.preview>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ExportsPreviewHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.exports.preview>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.exports.preview>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.exports
          .preview(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SelfUpdateKey() {
  return ['api', '/api/v1/self-update', 'POST'] as const
}

export function usePostApiV1SelfUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['self-update']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['self-update']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['self-update']['post']>[0]
      options: Parameters<(typeof client.api.v1)['self-update']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SelfUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['self-update']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['self-update']['post']>[0]
        options: Parameters<(typeof client.api.v1)['self-update']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['self-update']['post']>[0]
            options: Parameters<(typeof client.api.v1)['self-update']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['self-update'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SelfUpdateCheckVersionKey() {
  return ['api', '/api/v1/self-update/check_version', 'POST'] as const
}

export function usePostApiV1SelfUpdateCheckVersion<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['self-update']['check_version']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['self-update']['check_version']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[0]
      options: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SelfUpdateCheckVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api.v1)['self-update']['check_version']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[0]
        options: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[0]
            options: Parameters<(typeof client.api.v1)['self-update']['check_version']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1['self-update'].check_version.post(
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

export function getGetApiV1StaticsKey(options: Parameters<typeof client.api.v1.statics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/statics', keyArgs] as const
}

export function useGetApiV1Statics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.statics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.statics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StaticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.statics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Statics<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.statics.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.statics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.statics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1StaticsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.statics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.statics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SubscriptionsKey(
  options: Parameters<typeof client.api.v1.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions', keyArgs] as const
}

export function useGetApiV1Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.subscriptions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsKey() {
  return ['api', '/api/v1/subscriptions', 'POST'] as const
}

export function usePostApiV1Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.subscriptions.post>[0]
      options: Parameters<typeof client.api.v1.subscriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.subscriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.subscriptions.post>[0]
        options: Parameters<typeof client.api.v1.subscriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.subscriptions.post>[0]
            options: Parameters<typeof client.api.v1.subscriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.subscriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubscriptionsCreateKey(
  options: Parameters<typeof client.api.v1.subscriptions.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/create', keyArgs] as const
}

export function useGetApiV1SubscriptionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.subscriptions.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubscriptionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.subscriptions.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.subscriptions.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SubscriptionsIdKey(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/{id}', params, keyArgs] as const
}

export function useGetApiV1SubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1SubscriptionsIdKey() {
  return ['api', '/api/v1/subscriptions/{id}', 'PUT'] as const
}

export function usePutApiV1SubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1SubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.subscriptions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1SubscriptionsIdKey() {
  return ['api', '/api/v1/subscriptions/{id}', 'DELETE'] as const
}

export function useDeleteApiV1SubscriptionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1SubscriptionsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .subscriptions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SubscriptionsIdEditKey(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/subscriptions/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1SubscriptionsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubscriptionsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.subscriptions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.subscriptions>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SubscriptionsBulkKey() {
  return ['api', '/api/v1/subscriptions/bulk', 'POST'] as const
}

export function usePostApiV1SubscriptionsBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.subscriptions.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.subscriptions.bulk.post>[0]
      options: Parameters<typeof client.api.v1.subscriptions.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SubscriptionsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.subscriptions.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.subscriptions.bulk.post>[0]
        options: Parameters<typeof client.api.v1.subscriptions.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.subscriptions.bulk.post>[0]
            options: Parameters<typeof client.api.v1.subscriptions.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.subscriptions.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1SchedulerKey() {
  return ['api', '/api/v1/scheduler'] as const
}

export function useGetApiV1Scheduler<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.scheduler.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SchedulerKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.scheduler.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Scheduler<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.scheduler.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1SchedulerKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.scheduler.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.scheduler.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1SupportMessagesSendKey() {
  return ['api', '/api/v1/support/messages/send', 'POST'] as const
}

export function usePostApiV1SupportMessagesSend<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.support.messages.send.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.support.messages.send.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.support.messages.send.post>[0]
      options: Parameters<typeof client.api.v1.support.messages.send.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SupportMessagesSendKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.support.messages.send.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.support.messages.send.post>[0]
        options: Parameters<typeof client.api.v1.support.messages.send.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.support.messages.send.post>[0]
            options: Parameters<typeof client.api.v1.support.messages.send.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.support.messages.send.post(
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

export function getGetApiV1SystemLogsKey(
  options: Parameters<typeof client.api.v1.system_logs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/system_logs', keyArgs] as const
}

export function useGetApiV1SystemLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system_logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.system_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.system_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.system_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SystemLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.system_logs.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.system_logs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.system_logs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemLogsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.system_logs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system_logs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1SystemLogsIdKey(
  params: Parameters<typeof client.api.v1.system_logs>[0],
  options: Parameters<ReturnType<typeof client.api.v1.system_logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/system_logs/{id}', params, keyArgs] as const
}

export function useGetApiV1SystemLogsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.system_logs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.system_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemLogsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SystemLogsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.system_logs>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.system_logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SystemLogsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.system_logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.system_logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TaskSchedulersKey() {
  return ['api', '/api/v1/task_schedulers'] as const
}

export function useGetApiV1TaskSchedulers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_schedulers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskSchedulers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_schedulers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_schedulers.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TaskSchedulersKey() {
  return ['api', '/api/v1/task_schedulers', 'POST'] as const
}

export function usePostApiV1TaskSchedulers<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_schedulers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_schedulers.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.task_schedulers.post>[0]
      options: Parameters<typeof client.api.v1.task_schedulers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TaskSchedulersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_schedulers.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.task_schedulers.post>[0]
        options: Parameters<typeof client.api.v1.task_schedulers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.task_schedulers.post>[0]
            options: Parameters<typeof client.api.v1.task_schedulers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.task_schedulers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaskSchedulersCreateKey(
  options: Parameters<typeof client.api.v1.task_schedulers.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_schedulers/create', keyArgs] as const
}

export function useGetApiV1TaskSchedulersCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_schedulers.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskSchedulersCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_schedulers.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_schedulers.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TaskSchedulersIdKey(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
) {
  return ['api', '/api/v1/task_schedulers/{id}', params] as const
}

export function useGetApiV1TaskSchedulersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskSchedulersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TaskSchedulersIdKey() {
  return ['api', '/api/v1/task_schedulers/{id}', 'PUT'] as const
}

export function usePutApiV1TaskSchedulersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TaskSchedulersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .task_schedulers(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TaskSchedulersIdKey() {
  return ['api', '/api/v1/task_schedulers/{id}', 'DELETE'] as const
}

export function useDeleteApiV1TaskSchedulersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TaskSchedulersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .task_schedulers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaskSchedulersIdEditKey(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
) {
  return ['api', '/api/v1/task_schedulers/{id}/edit', params] as const
}

export function useGetApiV1TaskSchedulersIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskSchedulersIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_schedulers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskSchedulersIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_schedulers>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_schedulers(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TaskSchedulersBulkKey() {
  return ['api', '/api/v1/task_schedulers/bulk', 'POST'] as const
}

export function usePostApiV1TaskSchedulersBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_schedulers.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_schedulers.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[0]
      options: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TaskSchedulersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_schedulers.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[0]
        options: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[0]
            options: Parameters<typeof client.api.v1.task_schedulers.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.task_schedulers.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaskStatusesKey(
  options: Parameters<typeof client.api.v1.task_statuses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses', keyArgs] as const
}

export function useGetApiV1TaskStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_statuses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.task_statuses.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TaskStatusesKey() {
  return ['api', '/api/v1/task_statuses', 'POST'] as const
}

export function usePostApiV1TaskStatuses<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.task_statuses.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.task_statuses.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.task_statuses.post>[0]
      options: Parameters<typeof client.api.v1.task_statuses.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TaskStatusesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_statuses.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.task_statuses.post>[0]
        options: Parameters<typeof client.api.v1.task_statuses.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.task_statuses.post>[0]
            options: Parameters<typeof client.api.v1.task_statuses.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.task_statuses.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaskStatusesCreateKey(
  options: Parameters<typeof client.api.v1.task_statuses.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses/create', keyArgs] as const
}

export function useGetApiV1TaskStatusesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_statuses.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskStatusesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.task_statuses.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_statuses.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TaskStatusesIdKey(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses/{id}', params, keyArgs] as const
}

export function useGetApiV1TaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TaskStatusesIdKey() {
  return ['api', '/api/v1/task_statuses/{id}', 'PUT'] as const
}

export function usePutApiV1TaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TaskStatusesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.task_statuses(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TaskStatusesIdKey() {
  return ['api', '/api/v1/task_statuses/{id}', 'DELETE'] as const
}

export function useDeleteApiV1TaskStatusesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TaskStatusesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .task_statuses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaskStatusesIdEditKey(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/task_statuses/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1TaskStatusesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaskStatusesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.task_statuses>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaskStatusesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.task_statuses>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.task_statuses(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TaskStatusesBulkKey() {
  return ['api', '/api/v1/task_statuses/bulk', 'POST'] as const
}

export function usePostApiV1TaskStatusesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.task_statuses.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.task_statuses.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.task_statuses.bulk.post>[0]
      options: Parameters<typeof client.api.v1.task_statuses.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TaskStatusesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.task_statuses.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.task_statuses.bulk.post>[0]
        options: Parameters<typeof client.api.v1.task_statuses.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.task_statuses.bulk.post>[0]
            options: Parameters<typeof client.api.v1.task_statuses.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.task_statuses.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaxRatesKey(
  options?: Parameters<typeof client.api.v1.tax_rates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tax_rates', keyArgs] as const
}

export function useGetApiV1TaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tax_rates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.tax_rates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TaxRatesKey() {
  return ['api', '/api/v1/tax_rates', 'POST'] as const
}

export function usePostApiV1TaxRates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tax_rates.post>[0]
      options: Parameters<typeof client.api.v1.tax_rates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TaxRatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tax_rates.post>[0]
        options: Parameters<typeof client.api.v1.tax_rates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tax_rates.post>[0]
            options: Parameters<typeof client.api.v1.tax_rates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tax_rates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaxRatesCreateKey() {
  return ['api', '/api/v1/tax_rates/create'] as const
}

export function useGetApiV1TaxRatesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tax_rates.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesCreateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaxRatesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tax_rates.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesCreateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tax_rates.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TaxRatesIdKey(params: Parameters<typeof client.api.v1.tax_rates>[0]) {
  return ['api', '/api/v1/tax_rates/{id}', params] as const
}

export function useGetApiV1TaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tax_rates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tax_rates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TaxRatesIdKey() {
  return ['api', '/api/v1/tax_rates/{id}', 'PUT'] as const
}

export function usePutApiV1TaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tax_rates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TaxRatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tax_rates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TaxRatesIdKey() {
  return ['api', '/api/v1/tax_rates/{id}', 'DELETE'] as const
}

export function useDeleteApiV1TaxRatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tax_rates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TaxRatesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tax_rates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TaxRatesIdEditKey(
  params: Parameters<typeof client.api.v1.tax_rates>[0],
) {
  return ['api', '/api/v1/tax_rates/{id}/edit', params] as const
}

export function useGetApiV1TaxRatesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tax_rates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TaxRatesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tax_rates>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TaxRatesIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tax_rates>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tax_rates(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TaxRatesBulkKey() {
  return ['api', '/api/v1/tax_rates/bulk', 'POST'] as const
}

export function usePostApiV1TaxRatesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tax_rates.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tax_rates.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tax_rates.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tax_rates.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TaxRatesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.tax_rates.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tax_rates.bulk.post>[0]
        options: Parameters<typeof client.api.v1.tax_rates.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tax_rates.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tax_rates.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tax_rates.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TemplatesKey() {
  return ['api', '/api/v1/templates', 'POST'] as const
}

export function usePostApiV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.templates.post>[0]
      options: Parameters<typeof client.api.v1.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.templates.post>[0]
        options: Parameters<typeof client.api.v1.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.templates.post>[0]
            options: Parameters<typeof client.api.v1.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TemplatesPreviewHashKey() {
  return ['api', '/api/v1/templates/preview/{hash}', 'POST'] as const
}

export function usePostApiV1TemplatesPreviewHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.templates.preview>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.templates.preview>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.templates.preview>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TemplatesPreviewHashKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.templates.preview>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.templates.preview>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.templates
          .preview(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1SearchKey() {
  return ['api', '/api/v1/search', 'POST'] as const
}

export function usePostApiV1Search<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.search.post>[0]
      options: Parameters<typeof client.api.v1.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1SearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.search.post>[0]
        options: Parameters<typeof client.api.v1.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.search.post>[0]
            options: Parameters<typeof client.api.v1.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TokensKey(options: Parameters<typeof client.api.v1.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens', keyArgs] as const
}

export function useGetApiV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tokens.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tokens.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TokensKey() {
  return ['api', '/api/v1/tokens', 'POST'] as const
}

export function usePostApiV1Tokens<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tokens.post>[0]
      options: Parameters<typeof client.api.v1.tokens.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TokensKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tokens.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tokens.post>[0]
        options: Parameters<typeof client.api.v1.tokens.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tokens.post>[0]
            options: Parameters<typeof client.api.v1.tokens.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tokens.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TokensIdKey(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options: Parameters<ReturnType<typeof client.api.v1.tokens>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens/{id}', params, keyArgs] as const
}

export function useGetApiV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tokens>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TokensIdKey() {
  return ['api', '/api/v1/tokens/{id}', 'PUT'] as const
}

export function usePutApiV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tokens>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tokens(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TokensIdKey() {
  return ['api', '/api/v1/tokens/{id}', 'DELETE'] as const
}

export function useDeleteApiV1TokensId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TokensIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tokens>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tokens(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TokensIdEditKey(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options: Parameters<ReturnType<typeof client.api.v1.tokens>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1TokensIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tokens>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TokensIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tokens>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tokens>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tokens>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TokensCreateKey(
  options: Parameters<typeof client.api.v1.tokens.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tokens/create', keyArgs] as const
}

export function useGetApiV1TokensCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tokens.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TokensCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tokens.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TokensCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tokens.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tokens.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TokensBulkKey() {
  return ['api', '/api/v1/tokens/bulk', 'POST'] as const
}

export function usePostApiV1TokensBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tokens.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tokens.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tokens.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tokens.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TokensBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tokens.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tokens.bulk.post>[0]
        options: Parameters<typeof client.api.v1.tokens.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tokens.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tokens.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tokens.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersKey(options: Parameters<typeof client.api.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users', keyArgs] as const
}

export function useGetApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1UsersKey() {
  return ['api', '/api/v1/users', 'POST'] as const
}

export function usePostApiV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.post>[0]
      options: Parameters<typeof client.api.v1.users.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.post>[0]
        options: Parameters<typeof client.api.v1.users.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.post>[0]
            options: Parameters<typeof client.api.v1.users.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1UsersCreateKey(
  options: Parameters<typeof client.api.v1.users.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/create', keyArgs] as const
}

export function useGetApiV1UsersCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.users.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.users.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1UsersIdKey(
  params: Parameters<typeof client.api.v1.users>[0],
  options: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/users/{id}', params, keyArgs] as const
}

export function useGetApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1UsersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1UsersIdKey() {
  return ['api', '/api/v1/users/{id}', 'PUT'] as const
}

export function usePutApiV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1UsersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.users>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersBulkKey() {
  return ['api', '/api/v1/users/bulk', 'POST'] as const
}

export function usePostApiV1UsersBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.users.bulk.post>[0]
      options: Parameters<typeof client.api.v1.users.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.users.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.users.bulk.post>[0]
        options: Parameters<typeof client.api.v1.users.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.users.bulk.post>[0]
            options: Parameters<typeof client.api.v1.users.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1UsersUserDetachFromCompanyKey() {
  return ['api', '/api/v1/users/{user}/detach_from_company', 'DELETE'] as const
}

export function useDeleteApiV1UsersUserDetachFromCompany<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1UsersUserDetachFromCompanyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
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
              ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.users>['detach_from_company']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .users(params)
          .detach_from_company.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UsersUserInviteKey() {
  return ['api', '/api/v1/users/{user}/invite', 'POST'] as const
}

export function usePostApiV1UsersUserInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['invite']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UsersUserInviteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.users>['invite']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.users>['invite']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.users(params).invite.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1UserUserReconfirmKey() {
  return ['api', '/api/v1/user/{user}/reconfirm', 'POST'] as const
}

export function usePostApiV1UserUserReconfirm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.user>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1UserUserReconfirmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.user>['reconfirm']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .user(params)
          .reconfirm.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetWebcronKey() {
  return ['webcron', '/webcron'] as const
}

export function useGetWebcron<
  TError = Exclude<Awaited<ReturnType<typeof client.webcron.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webcron.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webcron.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebcronKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.webcron.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webcron.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetWebcron<
  TError = Exclude<Awaited<ReturnType<typeof client.webcron.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.webcron.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.webcron.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetWebcronKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.webcron.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.webcron.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WebhooksKey(options: Parameters<typeof client.api.v1.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks', keyArgs] as const
}

export function useGetApiV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WebhooksKey() {
  return ['api', '/api/v1/webhooks', 'POST'] as const
}

export function usePostApiV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.webhooks.post>[0]
      options: Parameters<typeof client.api.v1.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.webhooks.post>[0]
        options: Parameters<typeof client.api.v1.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.webhooks.post>[0]
            options: Parameters<typeof client.api.v1.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WebhooksIdKey(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options: Parameters<ReturnType<typeof client.api.v1.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks/{id}', params, keyArgs] as const
}

export function useGetApiV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1WebhooksIdKey() {
  return ['api', '/api/v1/webhooks/{id}', 'PUT'] as const
}

export function usePutApiV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1WebhooksIdKey() {
  return ['api', '/api/v1/webhooks/{id}', 'DELETE'] as const
}

export function useDeleteApiV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1WebhooksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1WebhooksIdEditKey(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options: Parameters<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1WebhooksIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WebhooksIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1WebhooksCreateKey(
  options: Parameters<typeof client.api.v1.webhooks.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/webhooks/create', keyArgs] as const
}

export function useGetApiV1WebhooksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.webhooks.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1WebhooksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.webhooks.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1WebhooksCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.webhooks.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.webhooks.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1WebhooksBulkKey() {
  return ['api', '/api/v1/webhooks/bulk', 'POST'] as const
}

export function usePostApiV1WebhooksBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.webhooks.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.webhooks.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.webhooks.bulk.post>[0]
      options: Parameters<typeof client.api.v1.webhooks.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WebhooksBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.webhooks.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.webhooks.bulk.post>[0]
        options: Parameters<typeof client.api.v1.webhooks.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.webhooks.bulk.post>[0]
            options: Parameters<typeof client.api.v1.webhooks.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.webhooks.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsVendorsKey() {
  return ['api', '/api/v1/reports/vendors', 'POST'] as const
}

export function usePostApiV1ReportsVendors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.vendors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.vendors.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.vendors.post>[0]
      options: Parameters<typeof client.api.v1.reports.vendors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsVendorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.vendors.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.vendors.post>[0]
        options: Parameters<typeof client.api.v1.reports.vendors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.vendors.post>[0]
            options: Parameters<typeof client.api.v1.reports.vendors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.vendors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsPurchaseOrdersKey() {
  return ['api', '/api/v1/reports/purchase_orders', 'POST'] as const
}

export function usePostApiV1ReportsPurchaseOrders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.purchase_orders.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.purchase_orders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.purchase_orders.post>[0]
      options: Parameters<typeof client.api.v1.reports.purchase_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsPurchaseOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.purchase_orders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.purchase_orders.post>[0]
        options: Parameters<typeof client.api.v1.reports.purchase_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.purchase_orders.post>[0]
            options: Parameters<typeof client.api.v1.reports.purchase_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.purchase_orders.post(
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

export function getPostApiV1ReportsPurchaseOrderItemsKey() {
  return ['api', '/api/v1/reports/purchase_order_items', 'POST'] as const
}

export function usePostApiV1ReportsPurchaseOrderItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.purchase_order_items.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.purchase_order_items.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsPurchaseOrderItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.purchase_order_items.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[0]
        options: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.purchase_order_items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.purchase_order_items.post(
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

export function getPostApiV1ReportsRecurringInvoiceItemsKey() {
  return ['api', '/api/v1/reports/recurring_invoice_items', 'POST'] as const
}

export function usePostApiV1ReportsRecurringInvoiceItems<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoice_items.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoice_items.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[0]
      options: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsRecurringInvoiceItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.recurring_invoice_items.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[0]
        options: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[0]
            options: Parameters<typeof client.api.v1.reports.recurring_invoice_items.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.recurring_invoice_items.post(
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

export function getPostApiV1ReportsLocationsKey() {
  return ['api', '/api/v1/reports/locations', 'POST'] as const
}

export function usePostApiV1ReportsLocations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.reports.locations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.locations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.locations.post>[0]
      options: Parameters<typeof client.api.v1.reports.locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.locations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.locations.post>[0]
        options: Parameters<typeof client.api.v1.reports.locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.locations.post>[0]
            options: Parameters<typeof client.api.v1.reports.locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReportsClientLocationsKey() {
  return ['api', '/api/v1/reports/client_locations', 'POST'] as const
}

export function usePostApiV1ReportsClientLocations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.reports.client_locations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.reports.client_locations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.reports.client_locations.post>[0]
      options: Parameters<typeof client.api.v1.reports.client_locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReportsClientLocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.reports.client_locations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.reports.client_locations.post>[0]
        options: Parameters<typeof client.api.v1.reports.client_locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.reports.client_locations.post>[0]
            options: Parameters<typeof client.api.v1.reports.client_locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.reports.client_locations.post(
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

export function getGetApiV1SubscriptionsStepsKey() {
  return ['api', '/api/v1/subscriptions/steps'] as const
}

export function useGetApiV1SubscriptionsSteps<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.subscriptions.steps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsStepsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions.steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1SubscriptionsSteps<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.subscriptions.steps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1SubscriptionsStepsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.subscriptions.steps.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.subscriptions.steps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RefreshReactKey() {
  return ['api', '/api/v1/refresh_react', 'POST'] as const
}

export function usePostApiV1RefreshReact<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.refresh_react.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.refresh_react.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.refresh_react.post>[0]
      options: Parameters<typeof client.api.v1.refresh_react.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RefreshReactKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.refresh_react.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.refresh_react.post>[0]
        options: Parameters<typeof client.api.v1.refresh_react.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.refresh_react.post>[0]
            options: Parameters<typeof client.api.v1.refresh_react.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.refresh_react.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LoginPrecheckKey() {
  return ['api', '/api/v1/login/precheck', 'POST'] as const
}

export function usePostApiV1LoginPrecheck<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.login.precheck.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.login.precheck.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.login.precheck.post>[0]
      options: Parameters<typeof client.api.v1.login.precheck.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LoginPrecheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.login.precheck.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.login.precheck.post>[0]
        options: Parameters<typeof client.api.v1.login.precheck.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.login.precheck.post>[0]
            options: Parameters<typeof client.api.v1.login.precheck.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.login.precheck.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1CompanyGatewaysCompanyGatewayCloneKey() {
  return ['api', '/api/v1/company_gateways/{company_gateway}/clone', 'POST'] as const
}

export function usePostApiV1CompanyGatewaysCompanyGatewayClone<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_gateways>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CompanyGatewaysCompanyGatewayCloneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.company_gateways>['clone']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.company_gateways>['clone']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .company_gateways(params)
          .clone.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1WebhooksWebhookRetryKey() {
  return ['api', '/api/v1/webhooks/{webhook}/retry', 'POST'] as const
}

export function usePostApiV1WebhooksWebhookRetry<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1WebhooksWebhookRetryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.webhooks>['retry']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .webhooks(params)
          .retry.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1FiltersEntityKey() {
  return ['api', '/api/v1/filters/{entity}', 'POST'] as const
}

export function usePostApiV1FiltersEntity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.filters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1FiltersEntityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.filters>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.filters>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.filters(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1LivePreviewKey() {
  return ['api', '/api/v1/live_preview', 'POST'] as const
}

export function usePostApiV1LivePreview<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.live_preview.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.live_preview.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.live_preview.post>[0]
      options: Parameters<typeof client.api.v1.live_preview.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LivePreviewKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.live_preview.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.live_preview.post>[0]
        options: Parameters<typeof client.api.v1.live_preview.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.live_preview.post>[0]
            options: Parameters<typeof client.api.v1.live_preview.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.live_preview.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CompaniesCompanyLogoKey(
  params: Parameters<typeof client.api.v1.companies>[0],
) {
  return ['api', '/api/v1/companies/{company}/logo', params] as const
}

export function useGetApiV1CompaniesCompanyLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.companies>['logo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesCompanyLogoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).logo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CompaniesCompanyLogo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.companies>['logo']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CompaniesCompanyLogoKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['logo']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.companies(params).logo.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DocumentsDocumentDownloadKey(
  params: Parameters<typeof client.api.v1.documents>[0],
) {
  return ['api', '/api/v1/documents/{document}/download', params] as const
}

export function useGetApiV1DocumentsDocumentDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.documents>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsDocumentDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DocumentsDocumentDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.documents>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsDocumentDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CompanyUsersUserKey() {
  return ['api', '/api/v1/company_users/{user}', 'PUT'] as const
}

export function usePutApiV1CompanyUsersUser<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.company_users>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CompanyUsersUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.company_users>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.company_users>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.company_users(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiV1CompanyUsersUserFlutterSettingsKey() {
  return ['api', '/api/v1/company_users/{user}/flutter_settings', 'PUT'] as const
}

export function usePutApiV1CompanyUsersUserFlutterSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.company_users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CompanyUsersUserFlutterSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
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
              ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.company_users>['flutter_settings']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .company_users(params)
          .flutter_settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CreditsKey(options: Parameters<typeof client.api.v1.credits.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits', keyArgs] as const
}

export function useGetApiV1Credits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.credits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.credits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Credits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.credits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.credits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CreditsKey() {
  return ['api', '/api/v1/credits', 'POST'] as const
}

export function usePostApiV1Credits<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.credits.post>[0]
      options: Parameters<typeof client.api.v1.credits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CreditsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.credits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.credits.post>[0]
        options: Parameters<typeof client.api.v1.credits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.credits.post>[0]
            options: Parameters<typeof client.api.v1.credits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.credits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CreditsIdKey(
  params: Parameters<typeof client.api.v1.credits>[0],
  options: Parameters<ReturnType<typeof client.api.v1.credits>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits/{id}', params, keyArgs] as const
}

export function useGetApiV1CreditsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.credits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CreditsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.credits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1CreditsIdKey() {
  return ['api', '/api/v1/credits/{id}', 'PUT'] as const
}

export function usePutApiV1CreditsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1CreditsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.credits>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.credits(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1CreditsIdKey() {
  return ['api', '/api/v1/credits/{id}', 'DELETE'] as const
}

export function useDeleteApiV1CreditsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1CreditsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.credits>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.credits(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CreditsIdEditKey(
  params: Parameters<typeof client.api.v1.credits>[0],
  options: Parameters<ReturnType<typeof client.api.v1.credits>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1CreditsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.credits>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CreditsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.credits>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1CreditsCreateKey(
  options: Parameters<typeof client.api.v1.credits.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credits/create', keyArgs] as const
}

export function useGetApiV1CreditsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.credits.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.credits.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CreditsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.credits.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.credits.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CreditsBulkKey() {
  return ['api', '/api/v1/credits/bulk', 'POST'] as const
}

export function usePostApiV1CreditsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.credits.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.credits.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.credits.bulk.post>[0]
      options: Parameters<typeof client.api.v1.credits.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CreditsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.credits.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.credits.bulk.post>[0]
        options: Parameters<typeof client.api.v1.credits.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.credits.bulk.post>[0]
            options: Parameters<typeof client.api.v1.credits.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.credits.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CreditInvitationKeyDownloadKey(
  params: Parameters<typeof client.api.v1.credit>[0],
  options: Parameters<ReturnType<typeof client.api.v1.credit>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/credit/{invitation_key}/download', params, keyArgs] as const
}

export function useGetApiV1CreditInvitationKeyDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.credit>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credit(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CreditInvitationKeyDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credit>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.credit>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credit>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credit(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1CreditsIdUploadKey() {
  return ['api', '/api/v1/credits/{id}/upload', 'POST'] as const
}

export function usePostApiV1CreditsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1CreditsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.credits>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.credits>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .credits(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1CreditsCreditActionKey(
  params: Parameters<typeof client.api.v1.credits>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.credits>>[0],
) {
  return ['api', '/api/v1/credits/{credit}/{action}', params, params2] as const
}

export function useGetApiV1CreditsCreditAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.credits>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsCreditActionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1CreditsCreditAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.credits>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.credits>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1CreditsCreditActionKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.credits>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.credits(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1DocumentsDocumentKey(
  params: Parameters<typeof client.api.v1.documents>[0],
) {
  return ['api', '/api/v1/documents/{document}', params] as const
}

export function useGetApiV1DocumentsDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DocumentsDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.documents>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsDocumentKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1DocumentsDocumentKey() {
  return ['api', '/api/v1/documents/{document}', 'PUT'] as const
}

export function usePutApiV1DocumentsDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1DocumentsDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.documents>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.documents(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1DocumentsDocumentKey() {
  return ['api', '/api/v1/documents/{document}', 'DELETE'] as const
}

export function useDeleteApiV1DocumentsDocument<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1DocumentsDocumentKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.documents>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.documents(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1DocumentsDocumentEditKey(
  params: Parameters<typeof client.api.v1.documents>[0],
) {
  return ['api', '/api/v1/documents/{document}/edit', params] as const
}

export function useGetApiV1DocumentsDocumentEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.documents>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsDocumentEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1DocumentsDocumentEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.documents>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.documents>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1DocumentsDocumentEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.documents>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.documents(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1DocumentsBulkKey() {
  return ['api', '/api/v1/documents/bulk', 'POST'] as const
}

export function usePostApiV1DocumentsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.documents.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.documents.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.documents.bulk.post>[0]
      options: Parameters<typeof client.api.v1.documents.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DocumentsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.documents.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.documents.bulk.post>[0]
        options: Parameters<typeof client.api.v1.documents.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.documents.bulk.post>[0]
            options: Parameters<typeof client.api.v1.documents.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.documents.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TagsKey(options: Parameters<typeof client.api.v1.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tags', keyArgs] as const
}

export function useGetApiV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TagsKey() {
  return ['api', '/api/v1/tags', 'POST'] as const
}

export function usePostApiV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tags.post>[0]
      options: Parameters<typeof client.api.v1.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tags.post>[0]
        options: Parameters<typeof client.api.v1.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tags.post>[0]
            options: Parameters<typeof client.api.v1.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TagsCreateKey() {
  return ['api', '/api/v1/tags/create'] as const
}

export function useGetApiV1TagsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tags.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1TagsCreateKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tags.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tags.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1TagsCreateKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tags.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TagsIdKey(params: Parameters<typeof client.api.v1.tags>[0]) {
  return ['api', '/api/v1/tags/{id}', params] as const
}

export function useGetApiV1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1TagsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetApiV1TagsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TagsIdKey() {
  return ['api', '/api/v1/tags/{id}', 'PUT'] as const
}

export function usePutApiV1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tags>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TagsIdKey() {
  return ['api', '/api/v1/tags/{id}', 'DELETE'] as const
}

export function useDeleteApiV1TagsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TagsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TagsIdEditKey(params: Parameters<typeof client.api.v1.tags>[0]) {
  return ['api', '/api/v1/tags/{id}/edit', params] as const
}

export function useGetApiV1TagsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tags>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagsIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TagsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tags>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tags>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TagsIdEditKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tags>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tags(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TagsBulkKey() {
  return ['api', '/api/v1/tags/bulk', 'POST'] as const
}

export function usePostApiV1TagsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tags.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tags.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tags.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tags.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TagsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tags.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tags.bulk.post>[0]
        options: Parameters<typeof client.api.v1.tags.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tags.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tags.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tags.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LocationsKey(
  options: Parameters<typeof client.api.v1.locations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations', keyArgs] as const
}

export function useGetApiV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.locations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.locations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.locations.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LocationsKey() {
  return ['api', '/api/v1/locations', 'POST'] as const
}

export function usePostApiV1Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.locations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.locations.post>[0]
      options: Parameters<typeof client.api.v1.locations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.locations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.locations.post>[0]
        options: Parameters<typeof client.api.v1.locations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.locations.post>[0]
            options: Parameters<typeof client.api.v1.locations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.locations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LocationsIdKey(
  params: Parameters<typeof client.api.v1.locations>[0],
  options: Parameters<ReturnType<typeof client.api.v1.locations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations/{id}', params, keyArgs] as const
}

export function useGetApiV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.locations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.locations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.locations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1LocationsIdKey() {
  return ['api', '/api/v1/locations/{id}', 'PUT'] as const
}

export function usePutApiV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1LocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.locations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.locations(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1LocationsIdKey() {
  return ['api', '/api/v1/locations/{id}', 'DELETE'] as const
}

export function useDeleteApiV1LocationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.locations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1LocationsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.locations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.locations(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1LocationsIdEditKey(
  params: Parameters<typeof client.api.v1.locations>[0],
  options: Parameters<ReturnType<typeof client.api.v1.locations>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1LocationsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.locations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.locations>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LocationsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.locations>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.locations>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.locations>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1LocationsCreateKey(
  options: Parameters<typeof client.api.v1.locations.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/locations/create', keyArgs] as const
}

export function useGetApiV1LocationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.locations.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.locations.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.locations.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1LocationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.locations.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.locations.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1LocationsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.locations.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.locations.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1LocationsBulkKey() {
  return ['api', '/api/v1/locations/bulk', 'POST'] as const
}

export function usePostApiV1LocationsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.locations.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.locations.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.locations.bulk.post>[0]
      options: Parameters<typeof client.api.v1.locations.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1LocationsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.locations.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.locations.bulk.post>[0]
        options: Parameters<typeof client.api.v1.locations.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.locations.bulk.post>[0]
            options: Parameters<typeof client.api.v1.locations.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.locations.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringInvoicesKey(
  options: Parameters<typeof client.api.v1.recurring_invoices.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices', keyArgs] as const
}

export function useGetApiV1RecurringInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_invoices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RecurringInvoicesKey() {
  return ['api', '/api/v1/recurring_invoices', 'POST'] as const
}

export function usePostApiV1RecurringInvoices<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.recurring_invoices.post>[0]
      options: Parameters<typeof client.api.v1.recurring_invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_invoices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.recurring_invoices.post>[0]
        options: Parameters<typeof client.api.v1.recurring_invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.recurring_invoices.post>[0]
            options: Parameters<typeof client.api.v1.recurring_invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.recurring_invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringInvoicesIdKey(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices/{id}', params, keyArgs] as const
}

export function useGetApiV1RecurringInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1RecurringInvoicesIdKey() {
  return ['api', '/api/v1/recurring_invoices/{id}', 'PUT'] as const
}

export function usePutApiV1RecurringInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1RecurringInvoicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_invoices(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1RecurringInvoicesIdKey() {
  return ['api', '/api/v1/recurring_invoices/{id}', 'DELETE'] as const
}

export function useDeleteApiV1RecurringInvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1RecurringInvoicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_invoices(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1RecurringInvoicesIdEditKey(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1RecurringInvoicesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .recurring_invoices(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringInvoicesIdEdit<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .recurring_invoices(params)
          .edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1RecurringInvoicesCreateKey(
  options: Parameters<typeof client.api.v1.recurring_invoices.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/recurring_invoices/create', keyArgs] as const
}

export function useGetApiV1RecurringInvoicesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_invoices.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_invoices.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1RecurringInvoicesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.recurring_invoices.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1RecurringInvoicesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_invoices.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.recurring_invoices.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1RecurringInvoicesBulkKey() {
  return ['api', '/api/v1/recurring_invoices/bulk', 'POST'] as const
}

export function usePostApiV1RecurringInvoicesBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.recurring_invoices.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.recurring_invoices.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[0]
      options: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringInvoicesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.recurring_invoices.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[0]
        options: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[0]
            options: Parameters<typeof client.api.v1.recurring_invoices.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.recurring_invoices.bulk.post(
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

export function getPostApiV1RecurringInvoicesIdUploadKey() {
  return ['api', '/api/v1/recurring_invoices/{id}/upload', 'POST'] as const
}

export function usePostApiV1RecurringInvoicesIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.recurring_invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1RecurringInvoicesIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']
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
              ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.recurring_invoices>['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .recurring_invoices(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TasksKey(options: Parameters<typeof client.api.v1.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks', keyArgs] as const
}

export function useGetApiV1Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tasks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tasks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TasksKey() {
  return ['api', '/api/v1/tasks', 'POST'] as const
}

export function usePostApiV1Tasks<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tasks.post>[0]
      options: Parameters<typeof client.api.v1.tasks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tasks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tasks.post>[0]
        options: Parameters<typeof client.api.v1.tasks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tasks.post>[0]
            options: Parameters<typeof client.api.v1.tasks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TasksIdKey(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options: Parameters<ReturnType<typeof client.api.v1.tasks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks/{id}', params, keyArgs] as const
}

export function useGetApiV1TasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tasks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1TasksIdKey() {
  return ['api', '/api/v1/tasks/{id}', 'PUT'] as const
}

export function usePutApiV1TasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1TasksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tasks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tasks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1TasksIdKey() {
  return ['api', '/api/v1/tasks/{id}', 'DELETE'] as const
}

export function useDeleteApiV1TasksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1TasksIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tasks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tasks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1TasksIdEditKey(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options: Parameters<ReturnType<typeof client.api.v1.tasks>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1TasksIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tasks>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TasksIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.tasks>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1TasksCreateKey(
  options: Parameters<typeof client.api.v1.tasks.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/tasks/create', keyArgs] as const
}

export function useGetApiV1TasksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tasks.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1TasksCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.tasks.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1TasksCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.tasks.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.tasks.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1TasksBulkKey() {
  return ['api', '/api/v1/tasks/bulk', 'POST'] as const
}

export function usePostApiV1TasksBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tasks.bulk.post>[0]
      options: Parameters<typeof client.api.v1.tasks.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TasksBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tasks.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tasks.bulk.post>[0]
        options: Parameters<typeof client.api.v1.tasks.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tasks.bulk.post>[0]
            options: Parameters<typeof client.api.v1.tasks.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tasks.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TasksIdUploadKey() {
  return ['api', '/api/v1/tasks/{id}/upload', 'POST'] as const
}

export function usePostApiV1TasksIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.tasks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TasksIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.tasks>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.tasks>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tasks(params).upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1TasksSortKey() {
  return ['api', '/api/v1/tasks/sort', 'POST'] as const
}

export function usePostApiV1TasksSort<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.tasks.sort.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.tasks.sort.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.tasks.sort.post>[0]
      options: Parameters<typeof client.api.v1.tasks.sort.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1TasksSortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.tasks.sort.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.tasks.sort.post>[0]
        options: Parameters<typeof client.api.v1.tasks.sort.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.tasks.sort.post>[0]
            options: Parameters<typeof client.api.v1.tasks.sort.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.tasks.sort.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1DesignsSetDefaultKey() {
  return ['api', '/api/v1/designs/set/default', 'POST'] as const
}

export function usePostApiV1DesignsSetDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.designs.set.default.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.designs.set.default.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.designs.set.default.post>[0]
      options: Parameters<typeof client.api.v1.designs.set.default.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1DesignsSetDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.designs.set.default.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.designs.set.default.post>[0]
        options: Parameters<typeof client.api.v1.designs.set.default.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.designs.set.default.post>[0]
            options: Parameters<typeof client.api.v1.designs.set.default.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.designs.set.default.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1QuotesKey(options: Parameters<typeof client.api.v1.quotes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes', keyArgs] as const
}

export function useGetApiV1Quotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Quotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.quotes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.quotes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1QuotesKey() {
  return ['api', '/api/v1/quotes', 'POST'] as const
}

export function usePostApiV1Quotes<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.quotes.post>[0]
      options: Parameters<typeof client.api.v1.quotes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1QuotesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.quotes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.quotes.post>[0]
        options: Parameters<typeof client.api.v1.quotes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.quotes.post>[0]
            options: Parameters<typeof client.api.v1.quotes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.quotes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1QuotesIdKey(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.quotes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes/{id}', params, keyArgs] as const
}

export function useGetApiV1QuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.quotes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1QuotesIdKey() {
  return ['api', '/api/v1/quotes/{id}', 'PUT'] as const
}

export function usePutApiV1QuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1QuotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.quotes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.quotes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1QuotesIdKey() {
  return ['api', '/api/v1/quotes/{id}', 'DELETE'] as const
}

export function useDeleteApiV1QuotesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1QuotesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.quotes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.quotes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1QuotesIdEditKey(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.quotes>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1QuotesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.quotes>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QuotesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.quotes>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1QuotesCreateKey(
  options: Parameters<typeof client.api.v1.quotes.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes/create', keyArgs] as const
}

export function useGetApiV1QuotesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.quotes.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QuotesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.quotes.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.quotes.create.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1QuotesBulkKey() {
  return ['api', '/api/v1/quotes/bulk', 'POST'] as const
}

export function usePostApiV1QuotesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.quotes.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.quotes.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.quotes.bulk.post>[0]
      options: Parameters<typeof client.api.v1.quotes.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1QuotesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.quotes.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.quotes.bulk.post>[0]
        options: Parameters<typeof client.api.v1.quotes.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.quotes.bulk.post>[0]
            options: Parameters<typeof client.api.v1.quotes.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.quotes.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1QuotesIdActionKey(
  params: Parameters<typeof client.api.v1.quotes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.quotes>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quotes/{id}/{action}', params, params2, keyArgs] as const
}

export function useGetApiV1QuotesIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.quotes>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesIdActionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QuotesIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.quotes>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuotesIdActionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.quotes>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quotes(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1QuoteInvitationKeyDownloadKey(
  params: Parameters<typeof client.api.v1.quote>[0],
  options: Parameters<ReturnType<typeof client.api.v1.quote>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/quote/{invitation_key}/download', params, keyArgs] as const
}

export function useGetApiV1QuoteInvitationKeyDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quote>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.quote>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuoteInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quote(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1QuoteInvitationKeyDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quote>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.quote>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1QuoteInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quote>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.quote(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1QuotesIdUploadKey() {
  return ['api', '/api/v1/quotes/{id}/upload', 'POST'] as const
}

export function usePostApiV1QuotesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.quotes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1QuotesIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.quotes>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.quotes>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .quotes(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1InvoicesKey(options: Parameters<typeof client.api.v1.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices', keyArgs] as const
}

export function useGetApiV1Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.invoices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.invoices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1InvoicesKey() {
  return ['api', '/api/v1/invoices', 'POST'] as const
}

export function usePostApiV1Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.invoices.post>[0]
      options: Parameters<typeof client.api.v1.invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1InvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.invoices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.invoices.post>[0]
        options: Parameters<typeof client.api.v1.invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.invoices.post>[0]
            options: Parameters<typeof client.api.v1.invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1InvoicesIdKey(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices/{id}', params, keyArgs] as const
}

export function useGetApiV1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1InvoicesIdKey() {
  return ['api', '/api/v1/invoices/{id}', 'PUT'] as const
}

export function usePutApiV1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1InvoicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.invoices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.invoices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1InvoicesIdKey() {
  return ['api', '/api/v1/invoices/{id}', 'DELETE'] as const
}

export function useDeleteApiV1InvoicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1InvoicesIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.invoices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.invoices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1InvoicesIdEditKey(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1InvoicesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InvoicesIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1InvoicesCreateKey() {
  return ['api', '/api/v1/invoices/create'] as const
}

export function useGetApiV1InvoicesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.invoices.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesCreateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InvoicesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.api.v1.invoices.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesCreateKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.invoices.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1InvoicesBulkKey() {
  return ['api', '/api/v1/invoices/bulk', 'POST'] as const
}

export function usePostApiV1InvoicesBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.invoices.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.invoices.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.invoices.bulk.post>[0]
      options: Parameters<typeof client.api.v1.invoices.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1InvoicesBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.invoices.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.invoices.bulk.post>[0]
        options: Parameters<typeof client.api.v1.invoices.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.invoices.bulk.post>[0]
            options: Parameters<typeof client.api.v1.invoices.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.invoices.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1InvoicesIdActionKey(
  params: Parameters<typeof client.api.v1.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.invoices>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices/{id}/{action}', params, params2, keyArgs] as const
}

export function useGetApiV1InvoicesIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.invoices>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdActionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InvoicesIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.invoices>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdActionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.invoices>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1InvoiceInvitationKeyDownloadKey(
  params: Parameters<typeof client.api.v1.invoice>[0],
  options: Parameters<ReturnType<typeof client.api.v1.invoice>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoice/{invitation_key}/download', params, keyArgs] as const
}

export function useGetApiV1InvoiceInvitationKeyDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoice>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoice>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoiceInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoice(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InvoiceInvitationKeyDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoice>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoice>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoiceInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoice>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoice(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1InvoicesIdDownloadKey(
  params: Parameters<typeof client.api.v1.invoices>[0],
) {
  return ['api', '/api/v1/invoices/{id}/download', params] as const
}

export function useGetApiV1InvoicesIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InvoicesIdDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdDownloadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.invoices(params).download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1InvoicesIdDeliveryNoteKey(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: Parameters<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/invoices/{id}/delivery_note', params, keyArgs] as const
}

export function useGetApiV1InvoicesIdDeliveryNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdDeliveryNoteKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .invoices(params)
          .delivery_note.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1InvoicesIdDeliveryNote<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1InvoicesIdDeliveryNoteKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['delivery_note']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .invoices(params)
          .delivery_note.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1InvoicesIdUploadKey() {
  return ['api', '/api/v1/invoices/{id}/upload', 'POST'] as const
}

export function usePostApiV1InvoicesIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1InvoicesIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.invoices>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .invoices(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1InvoicesInvoicePaymentScheduleKey() {
  return ['api', '/api/v1/invoices/{invoice}/payment_schedule', 'POST'] as const
}

export function usePostApiV1InvoicesInvoicePaymentSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1InvoicesInvoicePaymentScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']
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
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .invoices(params)
          .payment_schedule.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1InvoicesInvoicePaymentScheduleKey() {
  return ['api', '/api/v1/invoices/{invoice}/payment_schedule', 'DELETE'] as const
}

export function useDeleteApiV1InvoicesInvoicePaymentSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.invoices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1InvoicesInvoicePaymentScheduleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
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
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.invoices>['payment_schedule']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .invoices(params)
          .payment_schedule.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1InvoicesUpdateRemindersKey() {
  return ['api', '/api/v1/invoices/update_reminders', 'POST'] as const
}

export function usePostApiV1InvoicesUpdateReminders<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.invoices.update_reminders.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.invoices.update_reminders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.api.v1.invoices.update_reminders.post>[0]
      options: Parameters<typeof client.api.v1.invoices.update_reminders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1InvoicesUpdateRemindersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.invoices.update_reminders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.api.v1.invoices.update_reminders.post>[0]
        options: Parameters<typeof client.api.v1.invoices.update_reminders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.api.v1.invoices.update_reminders.post>[0]
            options: Parameters<typeof client.api.v1.invoices.update_reminders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.invoices.update_reminders.post(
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

export function getGetApiV1ProjectsKey(options: Parameters<typeof client.api.v1.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects', keyArgs] as const
}

export function useGetApiV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.projects.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.projects.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ProjectsKey() {
  return ['api', '/api/v1/projects', 'POST'] as const
}

export function usePostApiV1Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.projects.post>[0]
      options: Parameters<typeof client.api.v1.projects.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProjectsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.projects.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.projects.post>[0]
        options: Parameters<typeof client.api.v1.projects.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.projects.post>[0]
            options: Parameters<typeof client.api.v1.projects.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.projects.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProjectsIdKey(
  params: Parameters<typeof client.api.v1.projects>[0],
  options: Parameters<ReturnType<typeof client.api.v1.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects/{id}', params, keyArgs] as const
}

export function useGetApiV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.projects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.projects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.projects>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ProjectsIdKey() {
  return ['api', '/api/v1/projects/{id}', 'PUT'] as const
}

export function usePutApiV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ProjectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.projects>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.projects(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ProjectsIdKey() {
  return ['api', '/api/v1/projects/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ProjectsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ProjectsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.projects>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.projects(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProjectsIdEditKey(
  params: Parameters<typeof client.api.v1.projects>[0],
  options: Parameters<ReturnType<typeof client.api.v1.projects>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1ProjectsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.projects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.projects>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProjectsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.projects>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.projects>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProjectsCreateKey(
  options: Parameters<typeof client.api.v1.projects.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/projects/create', keyArgs] as const
}

export function useGetApiV1ProjectsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.projects.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.projects.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProjectsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.projects.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProjectsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.projects.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.projects.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ProjectsBulkKey() {
  return ['api', '/api/v1/projects/bulk', 'POST'] as const
}

export function usePostApiV1ProjectsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.projects.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.projects.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.projects.bulk.post>[0]
      options: Parameters<typeof client.api.v1.projects.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProjectsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.projects.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.projects.bulk.post>[0]
        options: Parameters<typeof client.api.v1.projects.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.projects.bulk.post>[0]
            options: Parameters<typeof client.api.v1.projects.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.projects.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ProjectsIdUploadKey() {
  return ['api', '/api/v1/projects/{id}/upload', 'POST'] as const
}

export function usePostApiV1ProjectsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.projects>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProjectsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.projects>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.projects>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .projects(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VendorsKey(options: Parameters<typeof client.api.v1.vendors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors', keyArgs] as const
}

export function useGetApiV1Vendors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.vendors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.vendors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Vendors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.vendors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.vendors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VendorsKey() {
  return ['api', '/api/v1/vendors', 'POST'] as const
}

export function usePostApiV1Vendors<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.vendors.post>[0]
      options: Parameters<typeof client.api.v1.vendors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VendorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.vendors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.vendors.post>[0]
        options: Parameters<typeof client.api.v1.vendors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.vendors.post>[0]
            options: Parameters<typeof client.api.v1.vendors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.vendors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VendorsIdKey(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options: Parameters<ReturnType<typeof client.api.v1.vendors>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors/{id}', params, keyArgs] as const
}

export function useGetApiV1VendorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.vendors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VendorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.vendors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1VendorsIdKey() {
  return ['api', '/api/v1/vendors/{id}', 'PUT'] as const
}

export function usePutApiV1VendorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1VendorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.vendors>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.vendors(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1VendorsIdKey() {
  return ['api', '/api/v1/vendors/{id}', 'DELETE'] as const
}

export function useDeleteApiV1VendorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1VendorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.vendors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.vendors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1VendorsIdEditKey(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options: Parameters<ReturnType<typeof client.api.v1.vendors>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1VendorsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.vendors>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VendorsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.vendors>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1VendorsCreateKey(
  options: Parameters<typeof client.api.v1.vendors.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/vendors/create', keyArgs] as const
}

export function useGetApiV1VendorsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.vendors.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1VendorsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.vendors.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1VendorsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.vendors.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.vendors.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1VendorsBulkKey() {
  return ['api', '/api/v1/vendors/bulk', 'POST'] as const
}

export function usePostApiV1VendorsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.vendors.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.vendors.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.vendors.bulk.post>[0]
      options: Parameters<typeof client.api.v1.vendors.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VendorsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.vendors.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.vendors.bulk.post>[0]
        options: Parameters<typeof client.api.v1.vendors.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.vendors.bulk.post>[0]
            options: Parameters<typeof client.api.v1.vendors.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.vendors.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1VendorsIdUploadKey() {
  return ['api', '/api/v1/vendors/{id}/upload', 'POST'] as const
}

export function usePostApiV1VendorsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.vendors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1VendorsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.vendors>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.vendors>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .vendors(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PaymentsKey(options: Parameters<typeof client.api.v1.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments', keyArgs] as const
}

export function useGetApiV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payments.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.payments.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PaymentsKey() {
  return ['api', '/api/v1/payments', 'POST'] as const
}

export function usePostApiV1Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.payments.post>[0]
      options: Parameters<typeof client.api.v1.payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.payments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.payments.post>[0]
        options: Parameters<typeof client.api.v1.payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.payments.post>[0]
            options: Parameters<typeof client.api.v1.payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PaymentsIdKey(
  params: Parameters<typeof client.api.v1.payments>[0],
  options: Parameters<ReturnType<typeof client.api.v1.payments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments/{id}', params, keyArgs] as const
}

export function useGetApiV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payments>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PaymentsIdKey() {
  return ['api', '/api/v1/payments/{id}', 'PUT'] as const
}

export function usePutApiV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PaymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payments>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payments(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PaymentsIdKey() {
  return ['api', '/api/v1/payments/{id}', 'DELETE'] as const
}

export function useDeleteApiV1PaymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PaymentsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payments>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payments(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PaymentsIdEditKey(
  params: Parameters<typeof client.api.v1.payments>[0],
  options: Parameters<ReturnType<typeof client.api.v1.payments>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1PaymentsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payments>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PaymentsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payments>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.payments>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PaymentsCreateKey(
  options: Parameters<typeof client.api.v1.payments.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/payments/create', keyArgs] as const
}

export function useGetApiV1PaymentsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payments.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payments.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PaymentsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.payments.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PaymentsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payments.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.payments.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PaymentsRefundKey() {
  return ['api', '/api/v1/payments/refund', 'POST'] as const
}

export function usePostApiV1PaymentsRefund<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.refund.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.payments.refund.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.payments.refund.post>[0]
      options: Parameters<typeof client.api.v1.payments.refund.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PaymentsRefundKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payments.refund.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.payments.refund.post>[0]
        options: Parameters<typeof client.api.v1.payments.refund.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.payments.refund.post>[0]
            options: Parameters<typeof client.api.v1.payments.refund.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payments.refund.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PaymentsBulkKey() {
  return ['api', '/api/v1/payments/bulk', 'POST'] as const
}

export function usePostApiV1PaymentsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.payments.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.payments.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.payments.bulk.post>[0]
      options: Parameters<typeof client.api.v1.payments.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PaymentsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.payments.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.payments.bulk.post>[0]
        options: Parameters<typeof client.api.v1.payments.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.payments.bulk.post>[0]
            options: Parameters<typeof client.api.v1.payments.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.payments.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1PaymentsIdUploadKey() {
  return ['api', '/api/v1/payments/{id}/upload', 'POST'] as const
}

export function usePostApiV1PaymentsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PaymentsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.payments>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.payments>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .payments(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1EmailsClientHistoryClientKey() {
  return ['api', '/api/v1/emails/clientHistory/{client}', 'POST'] as const
}

export function usePostApiV1EmailsClientHistoryClient<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.emails.clientHistory>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmailsClientHistoryClientKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.emails.clientHistory>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.emails
          .clientHistory(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1EmailsEntityHistoryKey() {
  return ['api', '/api/v1/emails/entityHistory', 'POST'] as const
}

export function usePostApiV1EmailsEntityHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.emails.entityHistory.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.emails.entityHistory.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.emails.entityHistory.post>[0]
      options: Parameters<typeof client.api.v1.emails.entityHistory.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1EmailsEntityHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.emails.entityHistory.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.emails.entityHistory.post>[0]
        options: Parameters<typeof client.api.v1.emails.entityHistory.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.emails.entityHistory.post>[0]
            options: Parameters<typeof client.api.v1.emails.entityHistory.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.emails.entityHistory.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ClientsKey(options: Parameters<typeof client.api.v1.clients.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients', keyArgs] as const
}

export function useGetApiV1Clients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Clients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.clients.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.clients.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ClientsKey() {
  return ['api', '/api/v1/clients', 'POST'] as const
}

export function usePostApiV1Clients<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.clients.post>[0]
      options: Parameters<typeof client.api.v1.clients.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.clients.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.clients.post>[0]
        options: Parameters<typeof client.api.v1.clients.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.clients.post>[0]
            options: Parameters<typeof client.api.v1.clients.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.clients.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ClientsIdKey(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: Parameters<ReturnType<typeof client.api.v1.clients>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients/{id}', params, keyArgs] as const
}

export function useGetApiV1ClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.clients>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ClientsIdKey() {
  return ['api', '/api/v1/clients/{id}', 'PUT'] as const
}

export function usePutApiV1ClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.clients(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ClientsIdKey() {
  return ['api', '/api/v1/clients/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ClientsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ClientsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.clients(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ClientsIdEditKey(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: Parameters<ReturnType<typeof client.api.v1.clients>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1ClientsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.clients>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.clients>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ClientsCreateKey(
  options: Parameters<typeof client.api.v1.clients.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/clients/create', keyArgs] as const
}

export function useGetApiV1ClientsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.clients.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.clients.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.clients.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.clients.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ClientsBulkKey() {
  return ['api', '/api/v1/clients/bulk', 'POST'] as const
}

export function usePostApiV1ClientsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.clients.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.clients.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.clients.bulk.post>[0]
      options: Parameters<typeof client.api.v1.clients.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.clients.bulk.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.clients.bulk.post>[0]
        options: Parameters<typeof client.api.v1.clients.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.clients.bulk.post>[0]
            options: Parameters<typeof client.api.v1.clients.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.clients.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientsIdUploadKey() {
  return ['api', '/api/v1/clients/{id}/upload', 'POST'] as const
}

export function usePostApiV1ClientsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .clients(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientsIdPurgeKey() {
  return ['api', '/api/v1/clients/{id}/purge', 'POST'] as const
}

export function usePostApiV1ClientsIdPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['purge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsIdPurgeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['purge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['purge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .clients(params)
          .purge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientsIdMergeableClientHashedIdMergeKey() {
  return ['api', '/api/v1/clients/{id}/{mergeable_client_hashed_id}/merge', 'POST'] as const
}

export function usePostApiV1ClientsIdMergeableClientHashedIdMerge<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.clients>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsIdMergeableClientHashedIdMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']>[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']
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
              ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.v1.clients>>['merge']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .clients(params)(params2)
          .merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientStatementKey() {
  return ['api', '/api/v1/client_statement', 'POST'] as const
}

export function usePostApiV1ClientStatement<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.client_statement.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.client_statement.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.client_statement.post>[0]
      options: Parameters<typeof client.api.v1.client_statement.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientStatementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.client_statement.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.client_statement.post>[0]
        options: Parameters<typeof client.api.v1.client_statement.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.client_statement.post>[0]
            options: Parameters<typeof client.api.v1.client_statement.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.client_statement.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ReactivateEmailBounceIdKey() {
  return ['api', '/api/v1/reactivate_email/{bounce_id}', 'POST'] as const
}

export function usePostApiV1ReactivateEmailBounceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.reactivate_email>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.reactivate_email>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.reactivate_email>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ReactivateEmailBounceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.reactivate_email>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.reactivate_email>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .reactivate_email(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientsClientUpdateTaxDataKey() {
  return ['api', '/api/v1/clients/{client}/updateTaxData', 'POST'] as const
}

export function usePostApiV1ClientsClientUpdateTaxData<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsClientUpdateTaxDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.clients>['updateTaxData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .clients(params)
          .updateTaxData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientsClientDocumentsKey() {
  return ['api', '/api/v1/clients/{client}/documents', 'POST'] as const
}

export function usePostApiV1ClientsClientDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['documents']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsClientDocumentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['documents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.clients>['documents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .clients(params)
          .documents.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ClientsClientShowSettingsKey() {
  return ['api', '/api/v1/clients/{client}/show_settings', 'POST'] as const
}

export function usePostApiV1ClientsClientShowSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ClientsClientShowSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.clients>['show_settings']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.clients>['show_settings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .clients(params)
          .show_settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ClientsClientVatStatusKey(
  params: Parameters<typeof client.api.v1.clients>[0],
) {
  return ['api', '/api/v1/clients/{client}/vat_status', params] as const
}

export function useGetApiV1ClientsClientVatStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsClientVatStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients(params).vat_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ClientsClientVatStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.clients>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ClientsClientVatStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.clients>['vat_status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.clients(params).vat_status.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PurchaseOrdersKey(
  options: Parameters<typeof client.api.v1.purchase_orders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders', keyArgs] as const
}

export function useGetApiV1PurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.purchase_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.purchase_orders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.purchase_orders.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PurchaseOrdersKey() {
  return ['api', '/api/v1/purchase_orders', 'POST'] as const
}

export function usePostApiV1PurchaseOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.purchase_orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.purchase_orders.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.purchase_orders.post>[0]
      options: Parameters<typeof client.api.v1.purchase_orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PurchaseOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.purchase_orders.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.purchase_orders.post>[0]
        options: Parameters<typeof client.api.v1.purchase_orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.purchase_orders.post>[0]
            options: Parameters<typeof client.api.v1.purchase_orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.purchase_orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PurchaseOrdersIdKey(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders/{id}', params, keyArgs] as const
}

export function useGetApiV1PurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1PurchaseOrdersIdKey() {
  return ['api', '/api/v1/purchase_orders/{id}', 'PUT'] as const
}

export function usePutApiV1PurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1PurchaseOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .purchase_orders(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1PurchaseOrdersIdKey() {
  return ['api', '/api/v1/purchase_orders/{id}', 'DELETE'] as const
}

export function useDeleteApiV1PurchaseOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1PurchaseOrdersIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .purchase_orders(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PurchaseOrdersIdEditKey(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1PurchaseOrdersIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PurchaseOrdersIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1PurchaseOrdersCreateKey(
  options: Parameters<typeof client.api.v1.purchase_orders.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders/create', keyArgs] as const
}

export function useGetApiV1PurchaseOrdersCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.purchase_orders.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PurchaseOrdersCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.purchase_orders.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.purchase_orders.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.purchase_orders.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PurchaseOrdersBulkKey() {
  return ['api', '/api/v1/purchase_orders/bulk', 'POST'] as const
}

export function usePostApiV1PurchaseOrdersBulk<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.purchase_orders.bulk.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.purchase_orders.bulk.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[0]
      options: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PurchaseOrdersBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.purchase_orders.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[0]
        options: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[0]
            options: Parameters<typeof client.api.v1.purchase_orders.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.purchase_orders.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PurchaseOrdersIdActionKey(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.purchase_orders>>[0],
  options: Parameters<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_orders/{id}/{action}', params, params2, keyArgs] as const
}

export function useGetApiV1PurchaseOrdersIdAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.purchase_orders>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersIdActionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .purchase_orders(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PurchaseOrdersIdAction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.purchase_orders>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrdersIdActionKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .purchase_orders(params)(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1PurchaseOrdersIdUploadKey() {
  return ['api', '/api/v1/purchase_orders/{id}/upload', 'POST'] as const
}

export function usePostApiV1PurchaseOrdersIdUpload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_orders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1PurchaseOrdersIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.purchase_orders>['upload']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .purchase_orders(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1PurchaseOrderInvitationKeyDownloadKey(
  params: Parameters<typeof client.api.v1.purchase_order>[0],
  options: Parameters<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/purchase_order/{invitation_key}/download', params, keyArgs] as const
}

export function useGetApiV1PurchaseOrderInvitationKeyDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_order>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrderInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .purchase_order(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1PurchaseOrderInvitationKeyDownload<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.purchase_order>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1PurchaseOrderInvitationKeyDownloadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.purchase_order>['download']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1
          .purchase_order(params)
          .download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ChartsChartSummaryKey() {
  return ['api', '/api/v1/charts/chart_summary', 'POST'] as const
}

export function usePostApiV1ChartsChartSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.chart_summary.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.chart_summary.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.chart_summary.post>[0]
      options: Parameters<typeof client.api.v1.charts.chart_summary.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsChartSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.chart_summary.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.chart_summary.post>[0]
        options: Parameters<typeof client.api.v1.charts.chart_summary.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.chart_summary.post>[0]
            options: Parameters<typeof client.api.v1.charts.chart_summary.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.chart_summary.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartsEntityTotalsKey() {
  return ['api', '/api/v1/charts/entity_totals', 'POST'] as const
}

export function usePostApiV1ChartsEntityTotals<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.entity_totals.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.entity_totals.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.entity_totals.post>[0]
      options: Parameters<typeof client.api.v1.charts.entity_totals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsEntityTotalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.entity_totals.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.entity_totals.post>[0]
        options: Parameters<typeof client.api.v1.charts.entity_totals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.entity_totals.post>[0]
            options: Parameters<typeof client.api.v1.charts.entity_totals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.entity_totals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartsAnalyticsSummaryKey() {
  return ['api', '/api/v1/charts/analytics_summary', 'POST'] as const
}

export function usePostApiV1ChartsAnalyticsSummary<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.analytics_summary.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.analytics_summary.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.analytics_summary.post>[0]
      options: Parameters<typeof client.api.v1.charts.analytics_summary.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsAnalyticsSummaryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.analytics_summary.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.analytics_summary.post>[0]
        options: Parameters<typeof client.api.v1.charts.analytics_summary.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.analytics_summary.post>[0]
            options: Parameters<typeof client.api.v1.charts.analytics_summary.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.analytics_summary.post(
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

export function getPostApiV1ChartsAnalyticsTotalsKey() {
  return ['api', '/api/v1/charts/analytics_totals', 'POST'] as const
}

export function usePostApiV1ChartsAnalyticsTotals<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.analytics_totals.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.analytics_totals.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.analytics_totals.post>[0]
      options: Parameters<typeof client.api.v1.charts.analytics_totals.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsAnalyticsTotalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.analytics_totals.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.analytics_totals.post>[0]
        options: Parameters<typeof client.api.v1.charts.analytics_totals.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.analytics_totals.post>[0]
            options: Parameters<typeof client.api.v1.charts.analytics_totals.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.analytics_totals.post(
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

export function getPostApiV1ChartsCashflowForecastKey() {
  return ['api', '/api/v1/charts/cashflow_forecast', 'POST'] as const
}

export function usePostApiV1ChartsCashflowForecast<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.cashflow_forecast.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.cashflow_forecast.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[0]
      options: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsCashflowForecastKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.cashflow_forecast.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[0]
        options: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[0]
            options: Parameters<typeof client.api.v1.charts.cashflow_forecast.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.cashflow_forecast.post(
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

export function getPostApiV1ChartsClientPaymentAnalyticsKey() {
  return ['api', '/api/v1/charts/client_payment_analytics', 'POST'] as const
}

export function usePostApiV1ChartsClientPaymentAnalytics<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.charts.client_payment_analytics.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.charts.client_payment_analytics.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[0]
      options: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsClientPaymentAnalyticsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.charts.client_payment_analytics.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[0]
        options: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[0]
            options: Parameters<typeof client.api.v1.charts.client_payment_analytics.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts.client_payment_analytics.post(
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

export function getPostApiV1ChartsProjectAnalyticsProjectKey() {
  return ['api', '/api/v1/charts/project_analytics/{project}', 'POST'] as const
}

export function usePostApiV1ChartsProjectAnalyticsProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.charts.project_analytics>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsProjectAnalyticsProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.charts.project_analytics>['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.v1.charts.project_analytics>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts
          .project_analytics(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ChartsProjectBurnupProjectKey() {
  return ['api', '/api/v1/charts/project_burnup/{project}', 'POST'] as const
}

export function usePostApiV1ChartsProjectBurnupProject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.charts.project_burnup>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ChartsProjectBurnupProjectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.charts.project_burnup>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.charts
          .project_burnup(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProductsKey(options: Parameters<typeof client.api.v1.products.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products', keyArgs] as const
}

export function useGetApiV1Products<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.api.v1.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1Products<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.products.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.api.v1.products.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ProductsKey() {
  return ['api', '/api/v1/products', 'POST'] as const
}

export function usePostApiV1Products<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.products.post>[0]
      options: Parameters<typeof client.api.v1.products.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.api.v1.products.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.products.post>[0]
        options: Parameters<typeof client.api.v1.products.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.products.post>[0]
            options: Parameters<typeof client.api.v1.products.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.products.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProductsIdKey(
  params: Parameters<typeof client.api.v1.products>[0],
  options: Parameters<ReturnType<typeof client.api.v1.products>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products/{id}', params, keyArgs] as const
}

export function useGetApiV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.products>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiV1ProductsIdKey() {
  return ['api', '/api/v1/products/{id}', 'PUT'] as const
}

export function usePutApiV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.products>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.products>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiV1ProductsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.products>['put']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.products>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.products>['put']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.products>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.products(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiV1ProductsIdKey() {
  return ['api', '/api/v1/products/{id}', 'DELETE'] as const
}

export function useDeleteApiV1ProductsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteApiV1ProductsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.products>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.products(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiV1ProductsIdEditKey(
  params: Parameters<typeof client.api.v1.products>[0],
  options: Parameters<ReturnType<typeof client.api.v1.products>['edit']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products/{id}/edit', params, keyArgs] as const
}

export function useGetApiV1ProductsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.products>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductsIdEdit<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.products>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.v1.products>['edit']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsIdEditKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['edit']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products(params).edit.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiV1ProductsCreateKey(
  options: Parameters<typeof client.api.v1.products.create.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/products/create', keyArgs] as const
}

export function useGetApiV1ProductsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.products.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.products.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiV1ProductsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.create.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.create.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.v1.products.create.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiV1ProductsCreateKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.products.create.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.v1.products.create.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiV1ProductsBulkKey() {
  return ['api', '/api/v1/products/bulk', 'POST'] as const
}

export function usePostApiV1ProductsBulk<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.products.bulk.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.api.v1.products.bulk.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.v1.products.bulk.post>[0]
      options: Parameters<typeof client.api.v1.products.bulk.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductsBulkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.v1.products.bulk.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.v1.products.bulk.post>[0]
        options: Parameters<typeof client.api.v1.products.bulk.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.v1.products.bulk.post>[0]
            options: Parameters<typeof client.api.v1.products.bulk.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1.products.bulk.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiV1ProductsIdUploadKey() {
  return ['api', '/api/v1/products/{id}/upload', 'POST'] as const
}

export function usePostApiV1ProductsIdUpload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['upload']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.products>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiV1ProductsIdUploadKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.v1.products>['upload']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[0]
        options: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[0]
            options: Parameters<ReturnType<typeof client.api.v1.products>['upload']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.v1
          .products(params)
          .upload.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
