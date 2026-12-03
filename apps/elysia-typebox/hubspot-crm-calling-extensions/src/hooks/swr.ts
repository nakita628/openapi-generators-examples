import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCrmKey() {
  return ['crm'] as const
}

export function getPostCrmExtensionsCalling202609InboundCallKey() {
  return ['crm', '/crm/extensions/calling/2026-09/inbound-call', 'POST'] as const
}

export function usePostCrmExtensionsCalling202609InboundCall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>[0]
      options?: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCalling202609InboundCallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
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
              (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['inbound-call']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09']['inbound-call'].post(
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

export function getPostCrmExtensionsCalling202609RecordingsReadyKey() {
  return ['crm', '/crm/extensions/calling/2026-09/recordings/ready', 'POST'] as const
}

export function usePostCrmExtensionsCalling202609RecordingsReady<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
      >[0]
      options?: Parameters<
        (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCalling202609RecordingsReadyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
        >[0]
        options?: Parameters<
          (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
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
              (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
            >[0]
            options?: Parameters<
              (typeof client.crm.extensions.calling)['2026-09']['recordings']['ready']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling[
          '2026-09'
        ].recordings.ready.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmExtensionsCalling202609AppIdSettingsKey(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
) {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', params] as const
}

export function useGetCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609AppIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions.calling['2026-09'](params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609AppIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions.calling['2026-09'](params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmExtensionsCalling202609AppIdSettingsKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', 'POST'] as const
}

export function usePostCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCalling202609AppIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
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
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          params,
        ).settings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmExtensionsCalling202609AppIdSettingsKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', 'DELETE'] as const
}

export function useDeleteCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmExtensionsCalling202609AppIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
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
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          params,
        ).settings.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmExtensionsCalling202609AppIdSettingsKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings', 'PATCH'] as const
}

export function usePatchCrmExtensionsCalling202609AppIdSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmExtensionsCalling202609AppIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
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
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          params,
        ).settings.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
) {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    params,
  ] as const
}

export function useGetCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.crm.extensions.calling)['2026-09']
      >['settings']['channel-connection']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions.calling['2026-09'](params).settings['channel-connection'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.crm.extensions.calling)['2026-09']
      >['settings']['channel-connection']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions.calling['2026-09'](params).settings['channel-connection'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey() {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    'POST',
  ] as const
}

export function usePostCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['post']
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
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](params).settings[
          'channel-connection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey() {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    'DELETE',
  ] as const
}

export function useDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['delete']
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
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](params).settings[
          'channel-connection'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey() {
  return [
    'crm',
    '/crm/extensions/calling/2026-09/{appId}/settings/channel-connection',
    'PATCH',
  ] as const
}

export function usePatchCrmExtensionsCalling202609AppIdSettingsChannelConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['channel-connection']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmExtensionsCalling202609AppIdSettingsChannelConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['channel-connection']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['channel-connection']['patch']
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
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['channel-connection']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](params).settings[
          'channel-connection'
        ].patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrmExtensionsCalling202609AppIdSettingsRecordingKey(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
) {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings/recording', params] as const
}

export function useGetCrmExtensionsCalling202609AppIdSettingsRecording<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['recording']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609AppIdSettingsRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions.calling['2026-09'](params).settings.recording.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrmExtensionsCalling202609AppIdSettingsRecording<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.crm.extensions.calling)['2026-09']>['settings']['recording']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrmExtensionsCalling202609AppIdSettingsRecordingKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crm.extensions.calling['2026-09'](params).settings.recording.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrmExtensionsCalling202609AppIdSettingsRecordingKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings/recording', 'POST'] as const
}

export function usePostCrmExtensionsCalling202609AppIdSettingsRecording<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrmExtensionsCalling202609AppIdSettingsRecordingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['post']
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
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          params,
        ).settings.recording.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCrmExtensionsCalling202609AppIdSettingsRecordingKey() {
  return ['crm', '/crm/extensions/calling/2026-09/{appId}/settings/recording', 'PATCH'] as const
}

export function usePatchCrmExtensionsCalling202609AppIdSettingsRecording<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.crm.extensions.calling)['2026-09']
        >['settings']['recording']['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crm.extensions.calling)['2026-09']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCrmExtensionsCalling202609AppIdSettingsRecordingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.crm.extensions.calling)['2026-09']
            >['settings']['recording']['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['patch']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.crm.extensions.calling)['2026-09']
          >['settings']['recording']['patch']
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
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.crm.extensions.calling)['2026-09']
              >['settings']['recording']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.crm.extensions.calling['2026-09'](
          params,
        ).settings.recording.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
