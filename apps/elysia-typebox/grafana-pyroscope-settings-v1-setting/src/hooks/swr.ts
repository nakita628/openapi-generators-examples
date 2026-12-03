import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getSettingsV1SettingsServiceKey() {
  return ['settings.v1.SettingsService'] as const
}

export function getPostSettingsV1SettingsServiceDeleteKey() {
  return ['settings.v1.SettingsService', '/settings.v1.SettingsService/Delete', 'POST'] as const
}

export function usePostSettingsV1SettingsServiceDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Delete']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[0]
      options: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsV1SettingsServiceDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Delete']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[0]
        options: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[0]
            options: Parameters<(typeof client)['settings.v1.SettingsService']['Delete']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['settings.v1.SettingsService'].Delete.post(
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

export function getPostSettingsV1SettingsServiceGetKey() {
  return ['settings.v1.SettingsService', '/settings.v1.SettingsService/Get', 'POST'] as const
}

export function usePostSettingsV1SettingsServiceGet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Get']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Get']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[0]
      options: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsV1SettingsServiceGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Get']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[0]
        options: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[0]
            options: Parameters<(typeof client)['settings.v1.SettingsService']['Get']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['settings.v1.SettingsService'].Get.post(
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

export function getPostSettingsV1SettingsServiceSetKey() {
  return ['settings.v1.SettingsService', '/settings.v1.SettingsService/Set', 'POST'] as const
}

export function usePostSettingsV1SettingsServiceSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Set']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Set']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[0]
      options: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSettingsV1SettingsServiceSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['settings.v1.SettingsService']['Set']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[0]
        options: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[0]
            options: Parameters<(typeof client)['settings.v1.SettingsService']['Set']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['settings.v1.SettingsService'].Set.post(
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
