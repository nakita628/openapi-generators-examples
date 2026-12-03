import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getGetIndexPhpSettingsAdminLogDownloadKey() {
  return ['index.php', '/index.php/settings/admin/log/download'] as const
}

export function useGetIndexPhpSettingsAdminLogDownload<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['index.php']['settings']['admin']['log']['download']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpSettingsAdminLogDownloadKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['index.php'].settings.admin.log.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndexPhpSettingsAdminLogDownload<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client)['index.php']['settings']['admin']['log']['download']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIndexPhpSettingsAdminLogDownloadKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client)['index.php']['settings']['admin']['log']['download']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['index.php'].settings.admin.log.download.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostOcsV2PhpSettingsApiDeclarativeValueKey() {
  return ['ocs', '/ocs/v2.php/settings/api/declarative/value', 'POST'] as const
}

export function usePostOcsV2PhpSettingsApiDeclarativeValue<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpSettingsApiDeclarativeValueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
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
              (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].settings.api.declarative.value.post(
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

export function getPostOcsV2PhpSettingsApiDeclarativeValueSensitiveKey() {
  return ['ocs', '/ocs/v2.php/settings/api/declarative/value-sensitive', 'POST'] as const
}

export function usePostOcsV2PhpSettingsApiDeclarativeValueSensitive<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOcsV2PhpSettingsApiDeclarativeValueSensitiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
        >[0]
        options: Parameters<
          (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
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
              (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['settings']['api']['declarative']['value-sensitive']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ocs['v2.php'].settings.api.declarative[
          'value-sensitive'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetOcsV2PhpSettingsApiDeclarativeFormsKey() {
  return ['ocs', '/ocs/v2.php/settings/api/declarative/forms'] as const
}

export function useGetOcsV2PhpSettingsApiDeclarativeForms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpSettingsApiDeclarativeFormsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].settings.api.declarative.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetOcsV2PhpSettingsApiDeclarativeForms<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetOcsV2PhpSettingsApiDeclarativeFormsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.ocs)['v2.php']['settings']['api']['declarative']['forms']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.ocs['v2.php'].settings.api.declarative.forms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
